# How to Talk to Your Experts

A quick guide to asking the Experts21 team questions in Claude Code. Open Claude Code in this project folder first, so it can find the agents in `.claude/agents/` and the skills in `.claude/skills/`.

There are three ways to ask:

| Way | When to use it | What happens |
|---|---|---|
| **Ask the whole team**: `/ask-experts <question>` | Questions that touch several areas (money, site, legal, marketing...) | The `expert-orchestrator` picks the experts it needs, runs them in parallel where it can, has the `red-team-reviewer` challenge anything involving money, and returns **one combined answer** |
| **Ask one expert**: name the agent in your request | Narrow questions in one area | Claude sends the question to that single agent |
| **Just ask**: type the question with no command | When you don't mind who answers | Claude picks: multi-part questions go to the orchestrator, narrow ones to the matching expert |

---

## 1. Ask the whole team

Start the message with `/ask-experts`, then write the question:

```
/ask-experts What are the three biggest things that could make this coffee shop fail in its first year, and what should we do about each?
```

You can also say it in plain words. Naming the orchestrator makes sure the team is used:

```
Use the expert-orchestrator to answer: what should we do first, second and third over the next 90 days to get this café open?
```

The combined answer always comes back in the same shape:

- **Bottom line**: the recommendation, in 2–4 sentences
- **Integrated analysis**: organized by topic, not by expert
- **Where the experts disagreed** and how that was resolved
- **Key assumptions & sources**
- **Next steps**, each with an owner (an agent name) and the decisions you need to make
- **Experts consulted**, with what each contributed

---

## 2. Example prompts that get several experts working together

Each of these needs four or more experts, so the orchestrator coordinates them and merges their work into one answer. The "likely experts" lists show who will probably be brought in; the orchestrator decides the final team.

### Example A: Choosing a neighborhood (site + money + legal + risk)

```
/ask-experts Compare Coral Gables and Wynwood for our first café. For a 1,200 sq ft space in each, what is the true yearly occupancy cost, how many tickets a day do we need to break even, what permits and lease terms worry you, and which one would you pick?
```

**Likely experts:** `site-selection-advisor` (rents, foot traffic, vacancy), `competitive-intelligence-analyst` (who is already nearby), `fpa-analyst` (break-even at each rent), `business-lease-attorney` (lease terms), `permitting-expediter` (city vs. county approvals), `risk-insurance-advisor` (flood zones), and `red-team-reviewer` (stress-tests the pick).

### Example B: Designing a menu that makes money (product + cost + culture + operations)

```
/ask-experts Design a launch menu of about 10 drinks and 6 food items that fits Miami: include a Cuban-coffee-inspired signature drink and a cold option for summer. Give me the cost and price of each item, the oat-milk upcharge, and whether our bar can make them fast enough at the morning peak.
```

**Likely experts:** `head-of-coffee` (drinks and recipes), `food-pastry-specialist` (food and bakery partners), `miami-cultural-advisor` (local fit, Spanish names), `supply-chain-procurement-manager` (ingredient costs), `fpa-analyst` (cost of goods and margins), and `cafe-operations-manager` (drinks per hour at the peak).

### Example C: Funding the opening (finance + tax + legal + challenge)

```
/ask-experts We have $150,000 of our own money. How much more do we need to open, should we use an SBA 7(a) loan, equipment leasing or an investor, what would the monthly payments do to profit in a slow first year, and what business entity should we set up?
```

**Likely experts:** `fpa-analyst` (startup budget and cash flow), `funding-capital-advisor` (SBA, leasing, investors), `accountant-tax-specialist` (entity choice and tax), `business-lease-attorney` (investor agreements), and `red-team-reviewer` (a worst-case slow first year).

### Example D: Launch plan for the first 90 days (brand + marketing + people + data)

```
/ask-experts Build our launch plan for the 30 days before and 60 days after opening day. Cover the brand and name direction, Instagram/TikTok and Google Business Profile, a loyalty program, local press and partnerships, how many staff to hire and train, and which numbers we should watch every week.
```

**Likely experts:** `brand-creative-director`, `digital-marketing-manager`, `crm-loyalty-growth-manager`, `pr-partnerships-manager`, `hr-talent-manager`, `barista-training-coach` and `data-bi-analyst`, with `engagement-lead` turning it into a dated plan.

**Tips for good team questions**
- Give your numbers and limits (budget, size, neighborhood, opening date). Experts can't see your conversation, but the orchestrator passes on what you say.
- Ask for a decision ("which would you pick?"), not just information.
- Ask for files if you want them: "save the model as a spreadsheet". Deliverables are saved in `outputs/<agent-name>/`.

---

## 3. Ask one specific expert

Name the agent in your request. The exact name is safest; the full list is in [expert-roster.md](expert-roster.md).

```
Use the fpa-analyst to rerun break-even at $80 per sq ft rent and an $8.50 average ticket.
```

```
Have the permitting-expediter build a permit timeline for a café in Miami Beach, from lease signing to opening day.
```

```
Ask the hr-talent-manager what we should pay baristas now that Florida's minimum wage is $15.00 an hour, and how tip pooling should work.
```

```
Use the red-team-reviewer to poke holes in our plan to open in Wynwood with a $250,000 SBA loan.
```

You can also type `@` in Claude Code and choose an agent from the list, then write your question.

**Which expert should I ask?**

| If your question is about... | Ask |
|---|---|
| Costs, profit, break-even, cash | `fpa-analyst` |
| Loans, investors, how to raise money | `funding-capital-advisor` |
| Which neighborhood or building | `site-selection-advisor` |
| Leases, contracts, entity, trademarks | `business-lease-attorney` |
| Permits and licenses | `permitting-expediter` |
| Insurance, hurricanes, flood | `risk-insurance-advisor` |
| Drinks, coffee quality, roasters | `head-of-coffee` |
| Food and pastry | `food-pastry-specialist` |
| Hiring, pay, tips | `hr-talent-manager` |
| Social media and Google listing | `digital-marketing-manager` |
| Local culture, Spanish/English | `miami-cultural-advisor` |
| What could go wrong with a plan | `red-team-reviewer` |
| Project roadmap and status | `engagement-lead` |
| Not sure / several areas | `/ask-experts` (the orchestrator) |

---

## 4. Changing the team

To add or improve an expert or a skill, use `/improve-team`:

```
/improve-team add a Roastmaster agent for in-house roasting
```

The `team-architect` agent makes the change, updates the roster, and runs the team checker.

---

## 5. Give an expert your documents

Every expert has its own folder, `knowledge/<agent-name>/`. Before answering, it checks the folder and reads only the files relevant to the question, so give files clear names (e.g. `2026-12-10-loi-coral-gables.pdf`). The README in each folder lists what belongs there. To keep a document available to an expert, save it there:

| Document | Put it in |
|---|---|
| A letter of intent or draft lease | `knowledge/business-lease-attorney/` (and a copy in `knowledge/site-selection-advisor/`) |
| Contractor bids | `knowledge/cafe-design-buildout-manager/` |
| Roaster price lists | `knowledge/head-of-coffee/` and `knowledge/supply-chain-procurement-manager/` |
| Loan offers | `knowledge/funding-capital-advisor/` |

**This repository is public.** Put anything confidential (signed leases, bank statements, IDs, personal data) in `knowledge/<agent-name>/private/`. That subfolder is git-ignored: the agent reads it on your computer, but it is never pushed to GitHub.

For a one-off question you can also attach or paste the document in your message; the orchestrator passes it to the experts who need it.

---

## 6. Meet the team

Each expert has a first name and a personality, and runs on the model that fits its job: opus for strategy, legal and finance judgment, sonnet for most specialist work, haiku for quick lookups. For example, `fpa-analyst` is **Daniel** (precise and dry, on opus) and `competitive-intelligence-analyst` is **Leo** (a quick scout, on haiku). The full list is in [agent-brains.md](agent-brains.md). You still call agents by their agent name, not their first name.

---

## Good to know

- **Research date:** the experts work from the research in `docs/`, dated 5 December 2026. Ask them to "re-check current prices online" when a number matters.
- **Advice only:** the experts don't sign, buy or send anything for you. Have a licensed attorney, CPA or insurance broker review legal, tax and insurance advice.
- **Time and cost:** a whole-team question runs several agents and takes longer than asking one expert. For quick, narrow questions, ask one expert.
