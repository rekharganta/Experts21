# 11. Technology Stack

## Summary
A café's tech stack is mostly its POS, which handles payments, menu, loyalty, online ordering and reporting. Independent reviews generally favor **Square for cafés and counter service** (low cost, no contract, free online ordering) and **Toast for full-service restaurants** (deeper features, better offline mode, 24/7 support). Processing fees, about 2.5–3.5% of card sales, are the main ongoing cost.

## POS comparison (published US rates, 2026)

| | Square | Toast |
|---|---|---|
| Best for (NerdWallet, FitSmallBusiness) | Cafés, quick service, bars; keeping costs low; no contracts | Full-service restaurants; restaurant-specific features |
| Software | Free plan available; paid tiers | $0 Starter Kit; $69/mo Point of Sale plan; custom plans |
| In-person processing | 2.6% + 10¢ (Square's own comparison page) | 2.49% + 15¢ if hardware bought upfront; 2.99% + 15¢ (or 3.09–3.69% + 15¢) on pay-as-you-go |
| Online ordering | Included in all plans | Included; linked to POS |
| Contracts | None | Often contract-based |
| Offline mode | More limited | Stronger |

Rates change; get written quotes. At $765,000 of mostly card sales (the base case in [04-costs.md](04-costs.md)), each 0.25 percentage points of processing fees is about $1,900 a year.

## Rest of the stack
- **Loyalty and order-ahead:** use the POS's built-in loyalty and online ordering first; consider a branded app later. DoorDash data shows branded-app customers are 30% more likely to reorder ([07-marketing.md](07-marketing.md)).
- **Delivery:** Uber Eats and DoorDash integrated with the POS to avoid tablet clutter.
- **Scheduling and payroll:** 7shifts, Homebase or the POS's payroll module; tip pooling and overtime rules.
- **Accounting:** QuickBooks Online or Xero linked to the POS; sales-tax reporting (7% Miami-Dade).
- **Inventory and costing:** recipe costing in a spreadsheet or the POS inventory module (ties to [10-menu-and-supply-chain.md](10-menu-and-supply-chain.md)).
- **Website and local search:** a simple site with the menu, hours and ordering link; Google Business Profile.
- **Wi-Fi and network:** a separate guest network; backup internet (LTE failover) so card payments keep working.
- **Security cameras, alarms, temperature monitoring:** sensors on refrigerators for food safety and insurance.

## Open questions
- Square vs Toast: get quotes at projected volume and compare total cost of ownership over three years.
- Is a branded app worth it in year one, or is POS loyalty enough?
- Integration list: POS ↔ accounting ↔ payroll ↔ delivery.

## Sources
- NerdWallet, [Toast vs Square 2026](https://www.nerdwallet.com/business/software/learn/toast-vs-square), [Toast POS review](https://www.nerdwallet.com/business/software/reviews/toast-pos)
- Square, [Square vs Toast](https://square.com/us/en/compare/square-vs-toast); Toast, [Toast vs Square](https://pos.toasttab.com/compare/toast-vs-square)
- FitSmallBusiness, [Toast vs Square for restaurants (Nov 2026)](https://fitsmallbusiness.com/toast-vs-square/); DEV Community, [Square vs Toast 2026](https://dev.to/zachariahm1/square-vs-toast-which-pos-should-you-pick-2026-4mn3)
- DoorDash Merchants, [loyalty program](https://merchants.doordash.com/es-us/blog/coffee-shop-loyalty-program)
