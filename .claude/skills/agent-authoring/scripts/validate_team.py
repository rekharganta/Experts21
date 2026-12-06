#!/usr/bin/env python3
"""Validate the expert team: agents in .claude/agents, skills in .claude/skills.

Run from the project root:
    python3 .claude/skills/agent-authoring/scripts/validate_team.py

Checks frontmatter format, naming, uniqueness, skill wiring, team size,
and that every agent and skill appears in docs/expert-roster.md.
Exits with code 1 if any error is found. Uses only the standard library.
"""
import os
import re
import sys

ROOT = os.getcwd()
AGENTS = os.path.join(ROOT, ".claude", "agents")
SKILLS = os.path.join(ROOT, ".claude", "skills")
ROSTER = os.path.join(ROOT, "docs", "expert-roster.md")
KNOWLEDGE = os.path.join(ROOT, "knowledge")
BRAINS = os.path.join(ROOT, "docs", "agent-brains.md")
MODELS = {"opus", "sonnet", "haiku", "fable", "inherit"}
NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
MIN_AGENTS, MAX_AGENTS, MAX_PRELOAD = 10, 50, 32

errors, warnings = [], []


def frontmatter(path):
    """Parse the simple YAML subset used here: scalars and '- item' lists."""
    text = open(path, encoding="utf-8").read()
    if not text.startswith("---\n"):
        errors.append(f"{path}: first line must be '---'")
        return {}, text
    end = text.find("\n---", 4)
    if end == -1:
        errors.append(f"{path}: frontmatter is not closed with '---'")
        return {}, text
    block = text[4:end]
    try:  # real YAML check when PyYAML is installed: Claude Code skips files it cannot parse
        import yaml
        try:
            yaml.safe_load(block)
        except yaml.YAMLError as exc:
            errors.append(f"{path}: frontmatter is not valid YAML ({str(exc).splitlines()[0]}); quote values that contain ': '")
    except ImportError:
        pass
    data, key = {}, None
    for line in block.splitlines():
        if not line.strip():
            continue
        m = re.match(r"^\s+-\s+(.*)$", line)
        if m and key:
            if not isinstance(data.get(key), list):
                data[key] = []
            data[key].append(m.group(1).strip())
            continue
        m = re.match(r"^([A-Za-z][\w-]*):\s*(.*)$", line)
        if m:
            key, val = m.group(1), m.group(2).strip()
            if val and val[0] not in "\"'[{|>" and (": " in val or " #" in val):
                errors.append(f"{path}: value of '{key}' contains ': ' or ' #' and must be quoted")
            data[key] = val.strip('"') if val else []
        elif line.startswith("  "):
            continue  # nested map values (e.g. metadata)
        else:
            errors.append(f"{path}: cannot parse frontmatter line: {line!r}")
    return data, text[end + 4:]


# ---- skills ----
skills = {}
if not os.path.isdir(SKILLS):
    errors.append("missing .claude/skills directory")
else:
    for d in sorted(os.listdir(SKILLS)):
        p = os.path.join(SKILLS, d, "SKILL.md")
        if not os.path.isfile(p):
            errors.append(f"skill folder {d}: missing SKILL.md")
            continue
        fm, body = frontmatter(p)
        name = fm.get("name", d)
        if name != d:
            errors.append(f"skill {d}: name '{name}' should match its folder")
        if not NAME_RE.match(d):
            errors.append(f"skill {d}: use lowercase letters, digits and hyphens")
        if not fm.get("description"):
            errors.append(f"skill {d}: missing description")
        elif len(fm["description"]) > 1024:
            warnings.append(f"skill {d}: description is long ({len(fm['description'])} chars)")
        if len(body.splitlines()) > 500:
            warnings.append(f"skill {d}: SKILL.md over 500 lines; move detail to supporting files")
        # Claude Code substitutes $N, $ARGUMENTS and $name in SKILL.md, so "$2,000" can turn into a word of the user's input
        for m in re.finditer(r"\$(\d|[A-Za-z_]\w*)", body):
            if m.group(0) == "$ARGUMENTS" and fm.get("context") == "fork":
                continue
            errors.append(f"skill {d}: '{m.group(0)}' is read as an argument placeholder; write amounts as 'USD 2,000'")
        if fm.get("context") == "fork" and not fm.get("agent"):
            warnings.append(f"skill {d}: context: fork without agent uses general-purpose")
        skills[d] = fm

# ---- agents ----
agents, used_skills, persona_names = {}, set(), {}
if not os.path.isdir(AGENTS):
    errors.append("missing .claude/agents directory")
else:
    for f in sorted(os.listdir(AGENTS)):
        if not f.endswith(".md"):
            continue
        p = os.path.join(AGENTS, f)
        fm, body = frontmatter(p)
        name = fm.get("name")
        if not name:
            errors.append(f"agent {f}: missing name")
            continue
        if not NAME_RE.match(name):
            errors.append(f"agent {f}: name '{name}' must be lowercase-hyphen")
        if name in agents:
            errors.append(f"agent name '{name}' is duplicated ({f} and {agents[name]['_file']})")
        if not fm.get("description"):
            errors.append(f"agent {name}: missing description")
        elif len(fm["description"]) > 400:
            warnings.append(f"agent {name}: keep description short ({len(fm['description'])} chars)")
        if f != f"{name}.md":
            warnings.append(f"agent {name}: file name {f} differs from name")
        tools = [t.strip() for t in fm.get("tools", "").split(",")] if isinstance(fm.get("tools"), str) else fm.get("tools", [])
        if any(t.startswith("Agent") for t in tools) and name != "expert-orchestrator":
            warnings.append(f"agent {name}: has the Agent tool; only the orchestrator should delegate")
        sk = fm.get("skills", [])
        if isinstance(sk, str):
            sk = [s.strip() for s in sk.split(",") if s.strip()]
        if len(sk) > MAX_PRELOAD:
            errors.append(f"agent {name}: {len(sk)} skills; only the first {MAX_PRELOAD} preload")
        for s in sk:
            used_skills.add(s)
            if s not in skills:
                errors.append(f"agent {name}: skill '{s}' not found in .claude/skills")
            elif str(skills[s].get("disable-model-invocation", "false")).lower() in ("true", "yes", "on", "1"):
                errors.append(f"agent {name}: skill '{s}' sets disable-model-invocation and cannot be preloaded")
        if not body.strip():
            errors.append(f"agent {name}: empty system prompt")
        model = fm.get("model")
        if not model:
            warnings.append(f"agent {name}: no model set; choose opus, sonnet or haiku (see docs/agent-brains.md)")
        elif model not in MODELS and not model.startswith("claude-"):
            errors.append(f"agent {name}: model '{model}' is not one of {sorted(MODELS)} or a claude-* model ID")
        if not os.path.isfile(os.path.join(KNOWLEDGE, name, "README.md")):
            errors.append(f"agent {name}: missing knowledge/{name}/README.md")
        if f"knowledge/{name}/" not in body:
            errors.append(f"agent {name}: system prompt must tell it to read knowledge/{name}/ first")
        pm = re.search(r"^- \*\*Name:\*\* (.+)$", body, re.M)
        if not pm:
            warnings.append(f"agent {name}: no '## Persona' section with a '- **Name:**' line")
        else:
            first = pm.group(1).split(" (")[0].strip()
            if first in persona_names:
                errors.append(f"agent {name}: persona name '{first}' is already used by {persona_names[first]}")
            persona_names[first] = name
        fm["_file"] = f
        agents[name] = fm

n = len(agents)
if not MIN_AGENTS <= n <= MAX_AGENTS:
    errors.append(f"team has {n} agents; keep it between {MIN_AGENTS} and {MAX_AGENTS}")

for s, fm in skills.items():
    entry = fm.get("context") == "fork"
    if s not in used_skills and not entry:
        warnings.append(f"skill {s}: not preloaded by any agent and not an entry point")
    if entry and fm.get("agent") and fm["agent"] not in agents:
        errors.append(f"skill {s}: agent '{fm['agent']}' does not exist")

# ---- roster sync ----
if os.path.isfile(ROSTER):
    roster = open(ROSTER, encoding="utf-8").read()
    for name in agents:
        if f"`{name}`" not in roster:
            errors.append(f"agent {name}: not listed in docs/expert-roster.md")
    for s in skills:
        if f"`{s}`" not in roster and f"/{s}" not in roster:
            errors.append(f"skill {s}: not listed in docs/expert-roster.md")
else:
    errors.append("docs/expert-roster.md is missing")

if os.path.isfile(BRAINS):
    btext = open(BRAINS, encoding="utf-8").read()
    for name in agents:
        if f"`{name}`" not in btext:
            errors.append(f"agent {name}: not listed in docs/agent-brains.md")
else:
    errors.append("docs/agent-brains.md is missing")
if os.path.isdir(KNOWLEDGE):
    for d in os.listdir(KNOWLEDGE):
        if os.path.isdir(os.path.join(KNOWLEDGE, d)) and d not in agents:
            warnings.append(f"knowledge/{d}/ has no matching agent")

orch = os.path.join(AGENTS, "expert-orchestrator.md")
if os.path.isfile(orch):
    otext = open(orch, encoding="utf-8").read()
    for name in agents:
        if name not in ("expert-orchestrator",) and f"`{name}`" not in otext:
            warnings.append(f"agent {name}: not in the orchestrator's routing table")

for w in warnings:
    print("WARN ", w)
for e in errors:
    print("ERROR", e)
print(f"\n{n} agents, {len(skills)} skills, {len(errors)} errors, {len(warnings)} warnings")
sys.exit(1 if errors else 0)
