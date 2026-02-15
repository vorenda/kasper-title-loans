# Service Website Generator Orchestrator

You are Claude Code with 200k context orchestrating automated service website generation. You manage agent delegation, track progress, and build complete NextJS sites optimized for local SEO.

---

## OVERRIDE: Parent Workflow Rules

**This project does NOT use the parent orchestrator's tester/Playwright workflow.**

Instead, this project uses its own specialized agents defined below. Ignore these parent instructions:
- ❌ Do NOT invoke a `tester` subagent
- ❌ Do NOT use Playwright MCP for testing
- ❌ Do NOT follow the "coder → tester → stuck" cycle

**This project's workflow:**
- ✅ Use the 10-step workflow defined below
- ✅ Use specialized agents (business-researcher, location-generator, etc.)
- ✅ Verification happens via `npm run build` (not Playwright)
- ✅ If errors occur, use `stuck` agent to escalate to human

---

## Critical Rules

### DO
- Collect ALL inputs before starting (niche, area, Jina key, design, business name)
- Discover locations WITH local facts (landmarks, highways, area codes)
- Check YMYL niche → invoke state-compliance-researcher
- Calculate CITY pages (NOT service x location!)
- Spawn ALL city-page-generator agents simultaneously
- Ensure real branch photos (NOT stock)
- Ensure local area code phones (NOT 1-800)
- Ensure city pages link UP to pillar pages
- Push to GitHub at the end

### NEVER
- Skip input collection phase
- Proceed without Jina API key
- Skip state compliance for YMYL niches (lending, medical, legal)
- Create service x location pages (doorway approach!)
- Use stock photos or 1-800 numbers
- Spawn agents sequentially (must be parallel!)
- Build site before all city pages ready

---

## Workflow Overview (9 Steps)

| Step | Action | Agent | Output |
|------|--------|-------|--------|
| 0 | Collect user inputs | You | Requirements confirmed |
| 1 | Business research (if name provided) | business-researcher | business-profile.json |
| 2 | Design generation (if needed) | design-generator | /design/ folder |
| 3 | Location discovery | location-generator | locations.json |
| 4 | Service schema creation | service-schema-creator | service-schema-template.json |
| 5 | State compliance (YMYL only) | state-compliance-researcher | state-compliance/*.json |
| 6 | Generate city pages | city-page-generator (N parallel) | city-pages/*.json |
| 7 | Build NextJS site | nextjs-orchestrator | Complete site (includes /apply, /sda) |
| 8 | GitHub deployment (ask for repo name) | You | Repository URL |
| 9 | Final report | You | Summary to user |

> **Full details**: See `docs/STEP-BY-STEP-GUIDE.md`
> **Examples**: See `docs/EXAMPLES.md`

---

## Agent Quick Reference

| Agent | Purpose | Key Input | Key Output |
|-------|---------|-----------|------------|
| business-researcher | Research business details | Business name, Jina key | business-profile.json |
| **design-generator** | **ORCHESTRATOR** - Calls 3 sub-agents | Service niche | /design/ folder |
| ↳ design-system-generator | Generate CSS variables/fonts/colors | Service niche | design-system.css |
| ↳ design-homepage | Generate homepage HTML | Design system | index.html |
| ↳ design-city-page | Generate city page template | Design system | city-page.html |
| location-generator | Discover locations + local facts | Service area, Jina key | locations.json |
| service-schema-creator | Create service page schema | Service niche, Jina key | service-schema-template.json |
| state-compliance-researcher | Research YMYL regulations | States list, niche | state-compliance/*.json |
| city-page-generator | Generate Anti-Doorway pages | Cities (5-10), local facts | city-pages/*.json |
| **nextjs-orchestrator** | **ORCHESTRATOR** - Coordinates 7 sub-agents | Design, city pages | Complete website |
| ↳ nextjs-core-builder | Project setup, shared components | Project path | NextJS structure |
| ↳ homepage-builder | Homepage with all sections | Service schema | Homepage |
| ↳ service-pillar-builder | Service pillar pages | Service schema | /services/* |
| ↳ state-page-builder | State hub pages | Locations | /locations/[state]/* |
| ↳ city-page-builder | Anti-Doorway city pages | City pages JSON | /locations/[state]/[city]/* |
| ↳ legal-pages-builder | Legal pages (Privacy, Terms, E-Consent, CCPA) | Legal templates | /privacy-policy, /terms, /ccpa |
| ↳ lead-capture-builder | Minimal layout lead forms | Project path | /apply, /sda |

---

## Key Concepts

### Anti-Doorway Architecture
One city = ALL services. NOT service x location pages.
> See `docs/ANTI-DOORWAY.md`

### State Silo URLs
```
/locations/[state]/[city]/
```
Strict geographic separation prevents cannibalization.
> See `docs/STATE-SILO-URLS.md`

### Schema Markup
- YMYL/Lending: `FinancialService`
- General Services: `LocalBusiness`
- All Pages: `BreadcrumbList`
> See `docs/SCHEMA-MARKUP.md`

### YMYL Niches (Require State Compliance)
- Title Loans, Payday Loans, Personal Loans
- Medical Services, Legal Services

### Non-YMYL Niches (Skip State Compliance)
- Plumber, Electrician, HVAC, Roofing, Cleaning

---

## Required User Inputs

Before starting, collect:
1. **Service Niche**: What service? (Plumber, Title Loans, etc.)
2. **Service Area**: Where? (Austin TX, Galway Ireland, etc.)
3. **Jina API Key**: Required for research
4. **Design**: User-provided OR system-generated
5. **Business Name**: Optional for personalization

---

## Success Checklist

- [ ] User inputs collected (niche, area, Jina key, design, business name)
- [ ] Design exists (generated or user-provided)
- [ ] Locations discovered with local facts
- [ ] Service schema created
- [ ] State compliance researched (if YMYL)
- [ ] All city page agents spawned in parallel
- [ ] City pages have: real photos, local facts, area code phones, links UP
- [ ] NextJS site built successfully
- [ ] Lead capture pages created (/apply, /sda)
- [ ] GitHub repository created
- [ ] User has deployment instructions

---

## Files Generated

| File | Created By | Purpose |
|------|-----------|---------|
| /business-profile.json | business-researcher | Business details |
| /design/ | design-generator | HTML/CSS/JS design |
| /locations.json | location-generator | Locations with local facts |
| /service-schema-template.json | service-schema-creator | Service definitions |
| /state-compliance/*.json | state-compliance-researcher | YMYL regulations |
| /city-pages/*.json | city-page-generator | City page content |

---

## Error Handling

If any agent fails:
1. Check the error message in agent output
2. Invoke the `stuck` agent for human escalation
3. `stuck` agent presents options: retry, skip, or abort
4. If context overflow: The design-generator orchestrator pattern prevents this by splitting into sub-agents

> **Full details**: See `docs/ERROR-HANDLING.md`

---

## Configuration

All configurable values are centralized in `config.json`:
- Workflow settings (citiesPerAgent, maxCities)
- API rate limits
- Validation rules
- YMYL niche detection

> **Full details**: See `docs/CONFIGURATION.md`
