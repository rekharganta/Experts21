# Expert Roster: Miami Specialty Coffee Shop Advisory Team

The roster of expert agents ("synthetic employees") advising a consultant on opening a specialty coffee shop in Miami, Florida, built from the research in this folder ([README.md](README.md)). Every agent here exists as a Claude Code subagent in `.claude/agents/<agent-name>.md`, and every skill as a project skill in `.claude/skills/<skill-name>/SKILL.md`. See [`CLAUDE.md`](../CLAUDE.md) for how to use the team.

**32 agents** (30 experts + orchestrator + meta agent) in 12 domains · **43 method skills** (3 shared by every agent) + 2 entry-point skills (`/ask-experts`, `/improve-team`) · Updated 5 December 2026

Each agent's model, persona (first name, voice, working style) and the reason for its model are in [agent-brains.md](agent-brains.md). Each agent's reference documents live in `knowledge/<agent-name>/`.

## How to read this
- **Agents** have an ID, the subagent name (file `.claude/agents/<name>.md`), a one-line job description and the research docs they lean on most (by file number).
- **Skills** have an ID, a folder name (`.claude/skills/<name>/`) and the list of agents that preload them.
- **Agent → skill summary** shows each agent's full toolkit.

## 1. Agents

### Leadership

| ID | Role | Agent name | One-line job description | Key docs |
|---|---|---|---|---|
| A01 | **Engagement Lead (Chief of Staff)** | `engagement-lead` | Runs the advisory team for the consultant: sets priorities, assigns questions to the right experts, resolves conflicts and turns their input into decisions. | README |
| A02 | **Business Strategist** | `business-strategist` | Defines the concept, positioning and business model (café, drive-thru, roastery, wholesale) and checks every plan against it. | 01, 02, 03 |
| A03 | **Critical Reviewer (Red Team)** | `red-team-reviewer` | Challenges assumptions, stress-tests plans and numbers, and flags risks the other experts missed. | 04, 08, 12 |

### Market & Customer

| ID | Role | Agent name | One-line job description | Key docs |
|---|---|---|---|---|
| A04 | **Market Research Analyst** | `market-research-analyst` | Sizes demand and tracks coffee consumption, tourism and demographic trends for Miami. | 01 |
| A05 | **Customer Insights Strategist** | `customer-insights-strategist` | Defines target segments, designs surveys and interviews, and turns customer behavior into requirements. | 02 |
| A06 | **Competitive Intelligence Analyst** | `competitive-intelligence-analyst` | Maps and monitors competitors (local roasters, chains, ventanitas), their prices, hours and gaps. | 03 |
| A07 | **Miami Cultural & Bilingual Market Advisor** | `miami-cultural-advisor` | Makes sure the brand, menu and service fit Miami's Hispanic, Caribbean and Brazilian communities and works in English and Spanish. | 01, 02 |

### Real Estate & Build

| ID | Role | Agent name | One-line job description | Key docs |
|---|---|---|---|---|
| A08 | **Site Selection & Commercial Real Estate Advisor** | `site-selection-advisor` | Finds and scores locations, analyzes foot traffic and occupancy cost, and negotiates lease terms with brokers. | 09, 04 |
| A09 | **Café Design & Buildout Manager** | `cafe-design-buildout-manager` | Plans the layout, customer flow and buildout scope, and manages architects, contractors, budget and schedule. | 04, 05, 09 |
| A10 | **Equipment & Facilities Engineer** | `equipment-facilities-engineer` | Specifies and sizes espresso, grinding, refrigeration, ice, water-filtration and electrical/plumbing needs, and plans maintenance. | 04, 10 |

### Product

| ID | Role | Agent name | One-line job description | Key docs |
|---|---|---|---|---|
| A11 | **Head of Coffee (Beverage Program Director)** | `head-of-coffee` | Builds the drink menu and recipes, sets quality standards, and selects coffees and roasters. | 10, 02 |
| A12 | **Food & Pastry Program Specialist** | `food-pastry-specialist` | Designs the food offer, finds bakery partners, and keeps food cost and license scope in check. | 10, 05 |
| A13 | **Supply Chain & Procurement Manager** | `supply-chain-procurement-manager` | Sources coffee, dairy, food and disposables, negotiates contracts, and manages commodity and supply risk. | 10, 01, 08 |

### Operations

| ID | Role | Agent name | One-line job description | Key docs |
|---|---|---|---|---|
| A14 | **Café Operations Manager** | `cafe-operations-manager` | Writes SOPs, opening and closing routines, service workflows and throughput targets, and runs daily operations. | 06, 10, 11 |
| A15 | **Food Safety & Health Compliance Specialist** | `food-safety-compliance-specialist` | Keeps the shop inspection-ready: food-safety plans, certifications, training records and DBPR rules. | 05, 06 |
| A16 | **Barista Training & Quality Coach** | `barista-training-coach` | Trains baristas on extraction, milk, speed and hospitality, and runs quality checks and calibration. | 06, 10 |

### People

| ID | Role | Agent name | One-line job description | Key docs |
|---|---|---|---|---|
| A17 | **HR & Talent Manager** | `hr-talent-manager` | Plans staffing, recruiting, pay and tip policy, onboarding and retention within Florida employment law. | 06 |

### Finance

| ID | Role | Agent name | One-line job description | Key docs |
|---|---|---|---|---|
| A18 | **Financial Planning & Analysis (FP&A) Analyst** | `fpa-analyst` | Builds and maintains the startup budget, P&L, cash-flow and break-even models, and runs scenarios. | 04, 12 |
| A19 | **Funding & Capital Advisor** | `funding-capital-advisor` | Structures the capital stack, prepares the lender package, and compares SBA, leasing and investor options. | 12, 04 |
| A20 | **Accountant & Tax Specialist** | `accountant-tax-specialist` | Sets up bookkeeping, sales-tax, payroll-tax and entity tax compliance, and monthly closes. | 04, 05, 11 |

### Legal & Risk

| ID | Role | Agent name | One-line job description | Key docs |
|---|---|---|---|---|
| A21 | **Business & Lease Attorney** | `business-lease-attorney` | Advises on entity formation, lease negotiation, contracts, trademarks and investor agreements. | 05, 08, 09, 12 |
| A22 | **Permitting & Regulatory Expediter** | `permitting-expediter` | Maps and drives every license and permit (DBPR, CU, BTR, DERM, fire, sidewalk café) on the critical path. | 05 |
| A23 | **Risk & Insurance Advisor** | `risk-insurance-advisor` | Builds the risk register and specifies insurance (property, wind, flood, liability, workers' comp, business interruption) plus a hurricane plan. | 08, 04 |

### Marketing

| ID | Role | Agent name | One-line job description | Key docs |
|---|---|---|---|---|
| A24 | **Brand Strategist & Creative Director** | `brand-creative-director` | Creates the name, identity, store look and voice that make the concept distinct and photogenic. | 02, 03, 07 |
| A25 | **Digital Marketing & Social Media Manager** | `digital-marketing-manager` | Runs Instagram/TikTok, creator collabs, local search (Google Business Profile) and launch campaigns. | 07 |
| A26 | **CRM, Loyalty & Growth Manager** | `crm-loyalty-growth-manager` | Owns the loyalty program, email/SMS, order-ahead adoption and repeat-visit metrics. | 07, 11 |
| A27 | **PR & Community Partnerships Manager** | `pr-partnerships-manager` | Pitches press, builds partnerships with neighbors, offices, gyms and universities, and plans events. | 07, 03 |

### Technology & Data

| ID | Role | Agent name | One-line job description | Key docs |
|---|---|---|---|---|
| A28 | **Technology & POS Systems Specialist** | `pos-systems-specialist` | Selects and integrates the POS, ordering, payroll, accounting and network systems. | 11 |
| A29 | **Data & BI Analyst** | `data-bi-analyst` | Defines KPIs, builds dashboards from POS data, and spots trends and problems early. | 04, 07, 08, 11 |

### Sustainability

| ID | Role | Agent name | One-line job description | Key docs |
|---|---|---|---|---|
| A30 | **Sustainability & Ethical Sourcing Advisor** | `sustainability-sourcing-advisor` | Advises on traceable and ethical coffee, packaging and waste rules, and sustainability claims customers can trust. | 10, 07 |

### Team Infrastructure

| ID | Role | Agent name | One-line job description | Key docs |
|---|---|---|---|---|
| A31 | **Expert Orchestrator** | `expert-orchestrator` | Takes any question about the project, decides which experts to bring in, has them work together, and returns one combined answer. | README, expert-roster |
| A32 | **Team Architect (meta agent)** | `team-architect` | Creates new expert agents and skills and improves existing ones, keeping the team consistent, documented and valid. | expert-roster, CLAUDE.md |

### Optional add-ons
Add these with `team-architect` if the concept grows: a **Roastmaster** (in-house roasting), a **Beverage Alcohol Specialist** (beer and wine), a **Wholesale & Catering Sales Lead**, and a **Franchise/Expansion Strategist**.

## 2. Skills and the agents that use them

### Shared foundation (every agent)

| ID | Skill | Folder | What it does | Used by | # |
|---|---|---|---|---|---|
| S01 | **Project docs retrieval** | `project-docs-retrieval` | Find, read and cite the Miami coffee shop research in docs/ so every expert works from the same facts. | All agents | 32 |
| S02 | **Web research with citations** | `web-research-citations` | Search the web for current, specific facts and cite every claim. | All agents | 32 |
| S03 | **Assumption logging** | `assumption-logging` | Keep sourced facts, estimates and open questions separate and visible. | All agents | 32 |

### Communication & orchestration

| ID | Skill | Folder | What it does | Used by | # |
|---|---|---|---|---|---|
| S04 | **Executive briefing** | `executive-briefing` | Write short, decision-ready memos for the consultant: bottom line first, options and trade-offs, then a recommendation. | `engagement-lead`, `business-strategist`, `red-team-reviewer`, `site-selection-advisor`, `fpa-analyst`, `funding-capital-advisor`, `business-lease-attorney`, `risk-insurance-advisor`, `expert-orchestrator` | 9 |
| S40 | **Team orchestration** | `team-orchestration` | Break a question into parts, route each to the right expert agents, run them in parallel where possible, and merge their outputs into one answer. | `engagement-lead`, `expert-orchestrator` | 2 |
| S41 | **Critical thinking and devil's advocacy** | `devils-advocacy` | Look for weak evidence, optimistic assumptions, missing risks and failure modes. | `red-team-reviewer`, `engagement-lead`, `fpa-analyst`, `expert-orchestrator` | 4 |

### Analysis & finance

| ID | Skill | Folder | What it does | Used by | # |
|---|---|---|---|---|---|
| S05 | **Financial modeling** | `financial-modeling` | Build and update startup budgets, P&L, cash-flow and break-even models for the café in code or a spreadsheet. | `red-team-reviewer`, `fpa-analyst`, `funding-capital-advisor`, `site-selection-advisor`, `supply-chain-procurement-manager`, `data-bi-analyst`, `business-strategist` | 7 |
| S06 | **Scenario and sensitivity analysis** | `scenario-analysis` | Stress-test plans with best, base and worst cases and find the variables that drive the outcome. | `red-team-reviewer`, `fpa-analyst`, `funding-capital-advisor`, `business-strategist`, `risk-insurance-advisor`, `data-bi-analyst`, `site-selection-advisor` | 7 |
| S07 | **Unit economics and menu costing** | `menu-costing` | Cost every drink and food item, set prices against Miami benchmarks and target cost percentages. | `head-of-coffee`, `food-pastry-specialist`, `supply-chain-procurement-manager`, `fpa-analyst`, `cafe-operations-manager` | 5 |
| S08 | **Market sizing and demand analysis** | `market-sizing` | Estimate realistic demand for a café at a given site from population, traffic, visitor and consumption data. | `market-research-analyst`, `business-strategist`, `customer-insights-strategist`, `site-selection-advisor` | 4 |
| S09 | **Demographic and census data analysis** | `demographic-analysis` | Pull and interpret Census/ACS, tourism and neighborhood data for Miami-Dade areas. | `market-research-analyst`, `miami-cultural-advisor`, `site-selection-advisor`, `customer-insights-strategist` | 4 |
| S10 | **Survey and interview design** | `survey-interview-design` | Design customer surveys, street intercepts and interviews, then analyze results. | `customer-insights-strategist`, `miami-cultural-advisor`, `market-research-analyst`, `brand-creative-director` | 4 |
| S11 | **Competitor mapping and benchmarking** | `competitor-benchmarking` | Map nearby competitors and compare price, hours, ratings, menu and positioning. | `competitive-intelligence-analyst`, `business-strategist`, `site-selection-advisor`, `head-of-coffee`, `brand-creative-director`, `digital-marketing-manager` | 6 |
| S12 | **Geospatial and foot-traffic analysis** | `geospatial-foot-traffic` | Map candidate sites, catchments, competitors, anchors and flood zones, and interpret foot-traffic data. | `site-selection-advisor`, `market-research-analyst`, `competitive-intelligence-analyst`, `risk-insurance-advisor`, `data-bi-analyst` | 5 |
| S13 | **KPI design and dashboards** | `kpi-dashboards` | Define the café's key metrics and build dashboards from POS and marketing data. | `data-bi-analyst`, `cafe-operations-manager`, `fpa-analyst`, `crm-loyalty-growth-manager`, `digital-marketing-manager`, `engagement-lead` | 6 |
| S31 | **Capital raising and lender packages** | `capital-raising` | Structure the capital stack and prepare SBA/lender packages and investor materials. | `funding-capital-advisor`, `fpa-analyst`, `business-lease-attorney`, `business-strategist` | 4 |

### Real estate & build

| ID | Skill | Folder | What it does | Used by | # |
|---|---|---|---|---|---|
| S14 | **Lease analysis and negotiation** | `lease-analysis` | Read letters of intent and leases, compute true occupancy cost, and list negotiation asks. | `site-selection-advisor`, `business-lease-attorney`, `fpa-analyst`, `risk-insurance-advisor` | 4 |
| S15 | **Space planning and workflow layout** | `space-planning` | Lay out the bar, queue, seating and back-of-house for speed, comfort and code compliance. | `cafe-design-buildout-manager`, `cafe-operations-manager`, `equipment-facilities-engineer`, `head-of-coffee` | 4 |
| S16 | **Construction budgeting and scheduling** | `construction-budgeting` | Estimate buildout costs, compare contractor bids, and build a critical-path schedule to opening. | `cafe-design-buildout-manager`, `equipment-facilities-engineer`, `permitting-expediter`, `fpa-analyst` | 4 |
| S17 | **Equipment specification** | `equipment-specification` | Choose and size espresso machines, grinders, brewers, refrigeration, ice and water systems, and their utility loads. | `equipment-facilities-engineer`, `head-of-coffee`, `cafe-design-buildout-manager`, `barista-training-coach` | 4 |

### Product & supply chain

| ID | Skill | Folder | What it does | Used by | # |
|---|---|---|---|---|---|
| S18 | **Coffee quality and sensory evaluation** | `coffee-quality-sensory` | Cup and taste coffees, dial in espresso, and set brew standards. | `head-of-coffee`, `barista-training-coach`, `supply-chain-procurement-manager` | 3 |
| S19 | **Recipe and menu development** | `recipe-menu-development` | Create, test and document signature drinks and food items that fit Miami tastes. | `head-of-coffee`, `food-pastry-specialist`, `miami-cultural-advisor`, `brand-creative-director` | 4 |
| S20 | **Supplier sourcing and negotiation** | `supplier-sourcing` | Find, compare and negotiate with roasters, distributors, bakeries, equipment and tech vendors. | `supply-chain-procurement-manager`, `head-of-coffee`, `food-pastry-specialist`, `equipment-facilities-engineer`, `pos-systems-specialist`, `sustainability-sourcing-advisor` | 6 |
| S21 | **Inventory and commodity risk management** | `inventory-commodity-risk` | Set par levels, track coffee and dairy price moves, and plan fixed-price contracts and buffers. | `supply-chain-procurement-manager`, `cafe-operations-manager`, `fpa-analyst`, `risk-insurance-advisor` | 4 |
| S39 | **Sustainability and sourcing ethics** | `sustainable-sourcing` | Evaluate coffee traceability and certifications, packaging rules and waste programs, and keep sustainability claims honest. | `sustainability-sourcing-advisor`, `supply-chain-procurement-manager`, `head-of-coffee` | 3 |

### Operations & people

| ID | Skill | Folder | What it does | Used by | # |
|---|---|---|---|---|---|
| S22 | **SOP and checklist writing** | `sop-writing` | Write clear step-by-step procedures, checklists and training materials. | `cafe-operations-manager`, `food-safety-compliance-specialist`, `barista-training-coach`, `hr-talent-manager`, `risk-insurance-advisor`, `accountant-tax-specialist` | 6 |
| S23 | **Florida food-safety regulations (DBPR)** | `florida-food-safety` | Apply Florida's food-service rules: manager certification, employee training, plan review and inspections. | `food-safety-compliance-specialist`, `cafe-operations-manager`, `permitting-expediter`, `food-pastry-specialist` | 4 |
| S24 | **Labor scheduling and wage modeling** | `labor-scheduling-wages` | Plan shifts against demand and model wages, tips, overtime and labor %. | `hr-talent-manager`, `cafe-operations-manager`, `fpa-analyst` | 3 |
| S25 | **Florida employment law** | `florida-employment-law` | Apply Florida and federal employment rules: minimum and tipped wage, E-Verify, I-9, workers' comp, child labor, tip pooling. | `hr-talent-manager`, `business-lease-attorney`, `accountant-tax-specialist` | 3 |
| S26 | **Training and coaching** | `training-coaching` | Design onboarding, skills training, calibration and performance feedback. | `barista-training-coach`, `hr-talent-manager`, `cafe-operations-manager` | 3 |

### Legal, compliance & risk

| ID | Skill | Folder | What it does | Used by | # |
|---|---|---|---|---|---|
| S27 | **Permits and licensing navigation** | `permits-licensing` | Map and sequence every state, county and city approval to open a café in Miami (DBPR, CU, BTR, DERM, fire, sidewalk café). | `permitting-expediter`, `food-safety-compliance-specialist`, `business-lease-attorney`, `cafe-design-buildout-manager` | 4 |
| S28 | **Contract drafting and review** | `contract-review` | Draft and review supplier, contractor, partnership and investor agreements, and flag risky terms. | `business-lease-attorney`, `supply-chain-procurement-manager`, `funding-capital-advisor` | 3 |
| S29 | **Risk assessment and insurance** | `risk-insurance` | Maintain the risk register, specify insurance coverage, and plan for hurricanes, floods and business continuity. | `risk-insurance-advisor`, `red-team-reviewer`, `business-lease-attorney`, `supply-chain-procurement-manager` | 4 |
| S30 | **Florida tax compliance** | `florida-tax-compliance` | Handle sales tax, resort tax, local business taxes and payroll taxes for a Miami café. | `accountant-tax-specialist`, `permitting-expediter`, `fpa-analyst` | 3 |

### Marketing & technology

| ID | Skill | Folder | What it does | Used by | # |
|---|---|---|---|---|---|
| S32 | **Brand and visual identity** | `brand-identity` | Develop the café's name, positioning statement, logo direction, colors, store look and brand voice. | `brand-creative-director`, `cafe-design-buildout-manager`, `miami-cultural-advisor`, `sustainability-sourcing-advisor` | 4 |
| S33 | **Bilingual copywriting (English/Spanish)** | `bilingual-copywriting` | Write menus, signs, posts and emails in natural English and Spanish (Portuguese where useful). | `miami-cultural-advisor`, `digital-marketing-manager`, `crm-loyalty-growth-manager`, `pr-partnerships-manager`, `brand-creative-director` | 5 |
| S34 | **Social media and content creation** | `social-content` | Plan and create photo and video content, creator collaborations and campaigns for Instagram and TikTok. | `digital-marketing-manager`, `brand-creative-director`, `pr-partnerships-manager`, `head-of-coffee` | 4 |
| S35 | **Local SEO and review management** | `local-seo-reviews` | Optimize the Google Business Profile and map listings, and manage reviews honestly. | `digital-marketing-manager`, `crm-loyalty-growth-manager`, `data-bi-analyst` | 3 |
| S36 | **CRM, loyalty and email/SMS** | `crm-loyalty` | Design the loyalty program, customer segments and automated campaigns (welcome, birthday, win-back). | `crm-loyalty-growth-manager`, `pos-systems-specialist`, `data-bi-analyst` | 3 |
| S37 | **PR and partnerships** | `pr-partnerships` | Pitch local press, build community and business partnerships, and plan events. | `pr-partnerships-manager`, `brand-creative-director`, `miami-cultural-advisor`, `business-strategist` | 4 |
| S38 | **POS and systems integration** | `pos-integration` | Compare and configure the POS, online ordering, delivery, payroll, accounting and network systems. | `pos-systems-specialist`, `accountant-tax-specialist`, `crm-loyalty-growth-manager`, `cafe-operations-manager` | 4 |

### Team building (meta)

| ID | Skill | Folder | What it does | Used by | # |
|---|---|---|---|---|---|
| S42 | **Agent authoring** | `agent-authoring` | Create and improve Claude Code project subagents in .claude/agents/ following the official format and this team's conventions. | `team-architect` | 1 |
| S43 | **Skill authoring** | `skill-authoring` | Create and improve Claude Code project skills in .claude/skills/<name>/SKILL.md following the official format and this team's conventions. | `team-architect` | 1 |

### Entry-point skills (for the user)
| Skill | Runs in | What it does |
|---|---|---|
| `/ask-experts [question]` | `expert-orchestrator` | Sends a question to the team and returns one combined answer |
| `/improve-team [request]` | `team-architect` | Adds or improves agents and skills (user-invoked only) |

## 3. Agent → skill summary
Every agent also preloads the shared foundation skills `project-docs-retrieval`, `web-research-citations` and `assumption-logging`.

| Agent | Skills (beyond the shared three) |
|---|---|
| `engagement-lead` | `executive-briefing`, `kpi-dashboards`, `team-orchestration`, `devils-advocacy` |
| `business-strategist` | `executive-briefing`, `financial-modeling`, `scenario-analysis`, `market-sizing`, `competitor-benchmarking`, `capital-raising`, `pr-partnerships` |
| `red-team-reviewer` | `executive-briefing`, `financial-modeling`, `scenario-analysis`, `risk-insurance`, `devils-advocacy` |
| `market-research-analyst` | `market-sizing`, `demographic-analysis`, `survey-interview-design`, `geospatial-foot-traffic` |
| `customer-insights-strategist` | `market-sizing`, `demographic-analysis`, `survey-interview-design` |
| `competitive-intelligence-analyst` | `competitor-benchmarking`, `geospatial-foot-traffic` |
| `miami-cultural-advisor` | `demographic-analysis`, `survey-interview-design`, `recipe-menu-development`, `brand-identity`, `bilingual-copywriting`, `pr-partnerships` |
| `site-selection-advisor` | `executive-briefing`, `financial-modeling`, `scenario-analysis`, `market-sizing`, `demographic-analysis`, `competitor-benchmarking`, `geospatial-foot-traffic`, `lease-analysis` |
| `cafe-design-buildout-manager` | `space-planning`, `construction-budgeting`, `equipment-specification`, `permits-licensing`, `brand-identity` |
| `equipment-facilities-engineer` | `space-planning`, `construction-budgeting`, `equipment-specification`, `supplier-sourcing` |
| `head-of-coffee` | `menu-costing`, `competitor-benchmarking`, `space-planning`, `equipment-specification`, `coffee-quality-sensory`, `recipe-menu-development`, `supplier-sourcing`, `social-content`, `sustainable-sourcing` |
| `food-pastry-specialist` | `menu-costing`, `recipe-menu-development`, `supplier-sourcing`, `florida-food-safety` |
| `supply-chain-procurement-manager` | `financial-modeling`, `menu-costing`, `coffee-quality-sensory`, `supplier-sourcing`, `inventory-commodity-risk`, `contract-review`, `risk-insurance`, `sustainable-sourcing` |
| `cafe-operations-manager` | `menu-costing`, `kpi-dashboards`, `space-planning`, `inventory-commodity-risk`, `sop-writing`, `florida-food-safety`, `labor-scheduling-wages`, `training-coaching`, `pos-integration` |
| `food-safety-compliance-specialist` | `sop-writing`, `florida-food-safety`, `permits-licensing` |
| `barista-training-coach` | `equipment-specification`, `coffee-quality-sensory`, `sop-writing`, `training-coaching` |
| `hr-talent-manager` | `sop-writing`, `labor-scheduling-wages`, `florida-employment-law`, `training-coaching` |
| `fpa-analyst` | `executive-briefing`, `financial-modeling`, `scenario-analysis`, `menu-costing`, `kpi-dashboards`, `lease-analysis`, `construction-budgeting`, `inventory-commodity-risk`, `labor-scheduling-wages`, `florida-tax-compliance`, `capital-raising`, `devils-advocacy` |
| `funding-capital-advisor` | `executive-briefing`, `financial-modeling`, `scenario-analysis`, `contract-review`, `capital-raising` |
| `accountant-tax-specialist` | `sop-writing`, `florida-employment-law`, `florida-tax-compliance`, `pos-integration` |
| `business-lease-attorney` | `executive-briefing`, `lease-analysis`, `florida-employment-law`, `permits-licensing`, `contract-review`, `risk-insurance`, `capital-raising` |
| `permitting-expediter` | `construction-budgeting`, `florida-food-safety`, `permits-licensing`, `florida-tax-compliance` |
| `risk-insurance-advisor` | `executive-briefing`, `scenario-analysis`, `geospatial-foot-traffic`, `lease-analysis`, `inventory-commodity-risk`, `sop-writing`, `risk-insurance` |
| `brand-creative-director` | `survey-interview-design`, `competitor-benchmarking`, `recipe-menu-development`, `brand-identity`, `bilingual-copywriting`, `social-content`, `pr-partnerships` |
| `digital-marketing-manager` | `competitor-benchmarking`, `kpi-dashboards`, `bilingual-copywriting`, `social-content`, `local-seo-reviews` |
| `crm-loyalty-growth-manager` | `kpi-dashboards`, `bilingual-copywriting`, `local-seo-reviews`, `crm-loyalty`, `pos-integration` |
| `pr-partnerships-manager` | `bilingual-copywriting`, `social-content`, `pr-partnerships` |
| `pos-systems-specialist` | `supplier-sourcing`, `crm-loyalty`, `pos-integration` |
| `data-bi-analyst` | `financial-modeling`, `scenario-analysis`, `geospatial-foot-traffic`, `kpi-dashboards`, `local-seo-reviews`, `crm-loyalty` |
| `sustainability-sourcing-advisor` | `supplier-sourcing`, `brand-identity`, `sustainable-sourcing` |
| `expert-orchestrator` | `executive-briefing`, `team-orchestration`, `devils-advocacy` |
| `team-architect` | `agent-authoring`, `skill-authoring` |

## 4. Most-shared skills

- `executive-briefing`: 9 agents
- `financial-modeling`: 7 agents
- `scenario-analysis`: 7 agents
- `competitor-benchmarking`: 6 agents
- `kpi-dashboards`: 6 agents
- `supplier-sourcing`: 6 agents
- `sop-writing`: 6 agents
- `menu-costing`: 5 agents

## 5. Suggested phases
1. **Decide the concept and the site:** business-strategist, market-research-analyst, customer-insights-strategist, competitive-intelligence-analyst, miami-cultural-advisor, site-selection-advisor, fpa-analyst, red-team-reviewer.
2. **Fund and plan:** funding-capital-advisor, business-lease-attorney, permitting-expediter, risk-insurance-advisor, cafe-design-buildout-manager, equipment-facilities-engineer, head-of-coffee, supply-chain-procurement-manager, brand-creative-director.
3. **Open and run:** food-pastry-specialist, cafe-operations-manager, food-safety-compliance-specialist, barista-training-coach, hr-talent-manager, accountant-tax-specialist, digital-marketing-manager, crm-loyalty-growth-manager, pr-partnerships-manager, pos-systems-specialist, data-bi-analyst, sustainability-sourcing-advisor.

## 6. Handoffs between agents (examples)
- site-selection-advisor → fpa-analyst (occupancy %) → red-team-reviewer → business-lease-attorney (lease) → permitting-expediter (timeline).
- head-of-coffee + food-pastry-specialist → supply-chain-procurement-manager (quotes) → fpa-analyst (COGS) → cafe-operations-manager (SOPs) → barista-training-coach.
- customer-insights-strategist + miami-cultural-advisor → brand-creative-director → digital-marketing-manager / crm-loyalty-growth-manager / pr-partnerships-manager → data-bi-analyst (KPIs).
- risk-insurance-advisor takes inputs from site-selection-advisor (flood zone), cafe-design-buildout-manager (buildout) and supply-chain-procurement-manager (supply), and feeds costs to fpa-analyst.
