# Simplified 9-Step Workflow

> Complete workflow for service website generation

## Step 0: COLLECT USER INPUTS

**Ask the user for:**
1. **Service Niche**: What service business? (e.g., "Plumber", "Title Loans", "HVAC")
2. **Service Area**: Main city/region (e.g., "Austin, Texas", "Galway, Ireland")
3. **Business Name** (OPTIONAL): For personalization
4. **Jina API Key**: Required for research and images
5. **HTML/CSS/JS Design** (OPTIONAL): User-provided or system-generated

**CRITICAL**: Do NOT proceed until you have:
- Service niche
- Service area
- Jina API key
- Design confirmation
- Business name (or confirmed generic)

---

## Step 1: BUSINESS RESEARCH

**If user PROVIDED a business name:**

Invoke `business-researcher` agent with:
- Business name
- Service niche
- Service area
- Jina API key

Agent outputs: `/business-profile.json`

**If NO business name:** Skip to Step 2

---

## Step 2: DESIGN GENERATION

**If user did NOT provide design:**

Invoke `design-generator` agent with service niche.

**Note:** `design-generator` is an **orchestrator** that calls 3 sub-agents sequentially:
1. `design-system-generator` → `/design/design-system.css` (CSS variables, fonts, colors)
2. `design-homepage` → `/design/index.html` (Homepage HTML using design system)
3. `design-city-page` → `/design/city-page.html` (Anti-Doorway city page template)

Each sub-agent runs in its own context window to prevent overflow.

Agent outputs: `/design/` folder with all design files

**If user provided design:** Save to `/design/index.html`

---

## Step 3: LOCATION DISCOVERY

Invoke `location-generator` agent with:
- Service area (main city/region)
- Jina API key
- Service niche

Agent discovers 20-50+ locations with LOCAL FACTS:
- Landmarks
- Highways
- Area codes
- Counties
- Neighboring towns

Agent outputs: `/locations.json`

**Verify:**
- All cities have local facts
- All cities have area codes
- All cities have county names

---

## Step 4: SERVICE SCHEMA CREATION

Invoke `service-schema-creator` agent with:
- Service niche
- Jina API key
- Sample locations

Agent outputs:
- `/service-schema-template.json`
- `/service-pillar-schema.json`

---

## Step 5: STATE COMPLIANCE RESEARCH (YMYL Only)

**Check if YMYL:**
- Title Loans, Payday Loans, Personal Loans → YES
- Medical Services, Legal Services → YES
- Plumber, Electrician, HVAC → NO (skip to Step 6)

Invoke `state-compliance-researcher` agent with:
- List of states from locations.json
- Service niche
- Jina API key

Agent outputs:
- `/state-compliance/[STATE].json` files
- `/state-compliance/index.json` summary

**Verify:**
- All states have compliance files
- Each has regulations and disclaimers
- Each has cityPageContent

---

## Step 6: GENERATE CITY PAGES

**Calculate and spawn agents:**
1. Count cities from `locations.json`
2. Calculate agents needed: `cities ÷ 7`
3. Spawn N `city-page-generator` agents SIMULTANEOUSLY

Each agent receives:
- Assigned cities (5-10)
- Service schema template
- Locations list (with local facts)
- State compliance data (if YMYL)
- Jina API key
- Service niche context
- Business profile (if available)

Each agent outputs: 5-10 JSON files in `/city-pages/`

**ALL agents work in parallel!**

**Verify all pages have:**
- Real branch photos (NOT stock)
- Local facts (landmarks, highways)
- State compliance data (if YMYL)
- Local area code phone numbers
- Internal links to pillar pages
- Schema markup

---

## Step 7: NEXTJS SITE BUILD

Invoke `nextjs-orchestrator` agent with:
- HTML/CSS/JS design
- City page JSON files
- State compliance data
- Service schema template
- Locations list
- Business profile (if available)

**Note:** `nextjs-orchestrator` coordinates 7 sub-agents:

1. `nextjs-core-builder` → Project setup, shared components (Header, Footer, Breadcrumbs, 404, 500)
2. `homepage-builder` → Homepage with Hero, Services, How It Works, Locations, FAQ
3. `service-pillar-builder` → `/services/` index and `/services/[service]/` pages
4. `state-page-builder` → `/locations/` index and `/locations/[state]/` pages
5. `city-page-builder` → `/locations/[state]/[city]/` Anti-Doorway pages
6. `legal-pages-builder` → `/privacy-policy`, `/terms-and-conditions`, `/e-consent`, `/ccpa`
7. `lead-capture-builder` → `/(minimal)/apply` and `/(minimal)/sda` pages

**Execution order:**
- Core setup runs first
- Homepage, services, states, cities can run in parallel
- Legal pages run after content pages (creates FormConsent component)
- Lead capture runs last (uses FormConsent from legal)

Agent builds with State Silo architecture:
- `/` - Homepage
- `/services/` - Service pillars
- `/locations/[state]/` - State pages
- `/locations/[state]/[city]/` - City pages

---

## Step 8: GITHUB DEPLOYMENT

**Ask user for GitHub repository name before deploying.**

Example prompt:
```
"What would you like to name the GitHub repository?"
Suggested: [business-name]-[area] (e.g., "murphys-plumbing-galway")
```

Then run:
```bash
git init
git add -A
git commit -m "Initial commit: [Niche] in [Area] website"
gh repo create [USER-PROVIDED-REPO-NAME] --public --source=. --push
```

---

## Step 9: FINAL REPORT

Report to user:
- Total pages generated
- Services covered
- Locations covered
- GitHub repository URL
- Instructions for running locally
- Deployment instructions

---

## Flow Diagram

```
USER: "Make me a service website for X in Y"
    ↓
[0] Collect inputs
    ↓
[1] Business research (if name provided)
    ↓
[2] Design generation (if needed)
    → design-system-generator → design-homepage → design-city-page
    ↓
[3] Location discovery → locations.json
    ↓
[4] Service schema → service-schema-template.json
    ↓
[5] State compliance (if YMYL) → state-compliance/*.json
    ↓
[6] Generate city pages (N agents in PARALLEL) → city-pages/*.json
    ↓
[7] Build NextJS site (nextjs-orchestrator → 7 sub-agents)
    → nextjs-core-builder → homepage-builder → service-pillar-builder
    → state-page-builder → city-page-builder → legal-pages-builder
    → lead-capture-builder
    ↓
[8] GitHub deployment
    ↓
[9] Report results
```
