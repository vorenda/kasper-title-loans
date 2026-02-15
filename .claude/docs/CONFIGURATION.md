# Configuration Guide

This document covers how to customize the Service Website Generator system, including YMYL detection, legal templates, schema types, and TypeScript interfaces.

---

## Table of Contents

1. [Central Configuration (config.json)](#central-configuration)
2. [YMYL Niche Detection](#ymyl-niche-detection)
3. [Legal Templates](#legal-templates)
4. [Schema Types](#schema-types)
5. [TypeScript Interfaces](#typescript-interfaces)
6. [Agent Configuration](#agent-configuration)

---

## Central Configuration

All configurable values are centralized in `/.claude/config.json`:

```json
{
  "version": "1.0.0",

  "workflow": {
    "citiesPerAgent": 7,
    "maxCitiesLocal": 50,
    "maxCitiesNational": 200,
    "maxCitiesPerState": 25
  },

  "api": {
    "jinaRateLimitMs": 1000,
    "jinaTimeoutMs": 30000,
    "maxRetries": 3
  },

  "validation": {
    "minLandmarksPerCity": 3,
    "minHighwaysPerCity": 2,
    "minNeighborsPerCity": 3,
    "maxNeuralMeshNeighbors": 4
  },

  "seo": {
    "titleMaxLength": 60,
    "descriptionMaxLength": 160,
    "minContentWords": 1500
  },

  "build": {
    "revalidateSeconds": 86400,
    "nodeMemoryMB": 4096
  }
}
```

### Using Config Values

In agents, reference config.json:
```
Read /.claude/config.json to get workflow.citiesPerAgent
```

---

## YMYL Niche Detection

YMYL (Your Money Your Life) niches require additional compliance steps.

### Default YMYL Niches

These niches automatically trigger state-compliance-researcher:

| Niche | Category | Requires |
|-------|----------|----------|
| Title Loans | Financial | State compliance, disclaimers |
| Payday Loans | Financial | State compliance, disclaimers |
| Personal Loans | Financial | State compliance, disclaimers |
| Installment Loans | Financial | State compliance, disclaimers |
| Medical Services | Health | HIPAA notices, disclaimers |
| Legal Services | Legal | Bar disclaimers, jurisdiction notes |
| Insurance | Financial | State licensing info |

### Non-YMYL Niches

These skip state compliance research:

- Plumber
- Electrician
- HVAC
- Roofing
- Carpet Cleaning
- Landscaping
- Auto Repair
- General Contractors

### Adding New YMYL Niches

To add a niche to YMYL detection:

1. **Update orchestrator CLAUDE.md:**
   ```markdown
   ### YMYL Niches (Require State Compliance)
   - Title Loans, Payday Loans, Personal Loans
   - Medical Services, Legal Services
   - YOUR_NEW_NICHE  # Add here
   ```

2. **Create compliance template:**
   ```
   /.claude/legal-templates/[niche]-compliance.mdx
   ```

3. **Update state-compliance-researcher:**
   Add research queries for new niche.

### Customizing YMYL Logic

In the main orchestrator, YMYL check:
```javascript
const ymylNiches = [
  'title loans', 'payday loans', 'personal loans',
  'medical', 'legal', 'insurance'
]

const isYMYL = ymylNiches.some(n =>
  serviceNiche.toLowerCase().includes(n)
)
```

---

## Legal Templates

Legal templates are MDX files in `/.claude/legal-templates/`.

### Available Templates

| File | Purpose | Required For |
|------|---------|--------------|
| `privacy-policy.mdx` | Privacy policy | All sites |
| `terms-and-conditions.mdx` | Terms of use | All sites |
| `e-consent.mdx` | Electronic consent | YMYL sites |
| `ccpa-privacy-rights.mdx` | CCPA/VCDPA rights | CA/VA users |
| `form-consent-language.mdx` | Form checkboxes | Lead forms |

### Adding New Templates

1. Create MDX file:
   ```markdown
   ---
   title: "New Legal Page"
   slug: "new-page"
   ---

   # {props.config.companyName} New Policy

   Content with {props.config.domain} placeholders...
   ```

2. Update legal-pages-builder.md to process new template

3. Add route in NextJS:
   ```
   /app/(main)/[new-slug]/page.tsx
   ```

### Template Placeholders

| Placeholder | Source | Example |
|-------------|--------|---------|
| `{props.config.domain}` | ENV var | example.com |
| `{props.config.companyName}` | business-profile.json | Acme Inc |
| `{props.config.supportEmail}` | Generated | info@example.com |
| `{props.config.effectiveDate}` | Build date | 2025-02-12 |
| `{props.config.hasCaliforniaUsers}` | locations.json | true/false |
| `{props.config.hasVirginiaUsers}` | locations.json | true/false |

---

## Schema Types

### LocalBusiness Schema (Non-YMYL)

For general service businesses:
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Business Name",
  "address": {...},
  "telephone": "...",
  "openingHours": "..."
}
```

### FinancialService Schema (YMYL)

For lending/financial services:
```json
{
  "@context": "https://schema.org",
  "@type": "FinancialService",
  "name": "Business Name",
  "address": {...},
  "telephone": "...",
  "areaServed": {...}
}
```

### Modifying Schema Types

In city-page-builder.md, the schema is selected based on niche:
```typescript
const schemaType = isYMYL ? 'FinancialService' : 'LocalBusiness'
```

To add custom schema:
1. Define schema structure
2. Update city-page-builder logic
3. Test with Google's Rich Results Test

---

## TypeScript Interfaces

### Location Interface

```typescript
interface Location {
  id: string                    // "dallas-tx"
  name: string                  // "Dallas"
  slug: string                  // "dallas"
  state: string                 // "Texas"
  stateCode: string             // "TX"
  type: 'city' | 'town'
  population?: number
  countyName: string            // "Dallas County"
  localAreaCode: string         // "214"
  coordinates: {
    latitude: number            // 32.7767
    longitude: number           // -96.7970
  }
  localFacts: {
    landmarks: string[]         // ["Reunion Tower", ...]
    highways: string[]          // ["I-35E", ...]
    majorExits?: string[]       // ["Exit 428A", ...]
    neighboringTowns: string[]  // ["Irving", ...]
    nearbyBusinessDistricts?: string[]
    majorEmployers?: string[]
    universities?: string[]
  }
  neuralMesh?: {
    ringPosition: number
    neighbors: {
      id: string
      name: string
      slug: string
      distanceMiles: number
    }[]
  }
}
```

### CityPage Interface

```typescript
interface CityPage {
  id: string
  city: string
  slug: string
  state: string
  stateCode: string
  stateSlug: string
  countyName: string
  serviceNiche: string

  seo: {
    title: string
    metaDescription: string
    canonicalUrl: string
    keywords?: string[]
  }

  hero: {
    h1: string
    subheadline: string
    ctaText: string
    ctaUrl: string
    secondaryCta?: {
      text: string
      url: string
    }
  }

  localProof: {
    headline: string
    directions: string
    landmarks: string[]
    highway: string
    exit?: string
    neighborhoodName?: string
    hours: Record<string, string>
    mapEmbedUrl?: string
  }

  nap: {
    name: string
    street: string
    city: string
    state: string
    zip: string
    phone: string
    formattedPhone: string
    formattedAddress: string
    coordinates: {
      latitude: number
      longitude: number
    }
    googleMapsUrl?: string
  }

  productLinks: {
    headline: string
    intro: string
    services: {
      name: string
      slug: string
      url: string
      description: string
      anchorText: string
    }[]
  }

  stateCompliance?: {
    headline: string
    content: string
    keyPoints: string[]
    regulatoryBody: string
    regulatoryUrl: string
    disclaimer: string
  }

  nearbyLocations: {
    headline: string
    intro: string
    cities: {
      name: string
      slug: string
      url: string
      distanceMiles: number
    }[]
  }

  faq?: {
    question: string
    answer: string
  }[]

  breadcrumbs: {
    label: string
    url: string
  }[]

  images?: {
    hero?: {
      url: string
      alt: string
      caption?: string
    }
  }

  metadata: {
    generatedAt: string
    generator: string
    version: string
  }
}
```

### ServiceSchema Interface

```typescript
interface ServiceSchema {
  schemaVersion: string
  serviceNiche: string
  totalServices: number
  lastUpdated: string
  dataSource: string

  services: {
    name: string
    slug: string
    category: string
    description: string
  }[]

  examples?: ServicePage[]

  schemaTemplate: {
    // Field definitions with types
  }
}
```

### StateCompliance Interface

```typescript
interface StateCompliance {
  stateCode: string
  stateName: string
  serviceNiche: string
  lastUpdated: string
  lastVerified: string
  researchSources: string[]

  legalStatus: {
    isLegal: boolean
    loanTypeAllowed: string
    restrictions: string
    notes: string
  }

  regulations: {
    maxLoanAmount: string
    minLoanAmount: string
    maxAPR: string
    maxLoanTerm: string
    minLoanTerm: string
    allowsRollover: boolean
    rolloverLimit: string
    coolingOffPeriod: string
    paymentPlanRequired: boolean
    databaseRequired: boolean
  }

  fees: {
    maxOriginationFee: string
    maxLatePaymentFee: string
    maxNSFFee: string
    otherFees: string
  }

  licensing: {
    required: boolean
    licenseType: string
    regulatoryBody: string
    regulatoryUrl: string
    verificationUrl: string
  }

  consumerProtections: {
    rightToRescind: {
      available: boolean
      period: string
      notes: string
    }
    requiredDisclosures: string[]
    prohibitedPractices: string[]
    collectionRules: {
      canRepossess: boolean
      repossessionNotice: string
      deficiencyBalance: string
      gracePeriod: string
    }
  }

  recentChanges?: {
    date: string
    change: string
    source: string
  }[]

  cityPageContent: {
    headline: string
    intro: string
    keyPoints: string[]
    disclaimer: string
  }
}
```

---

## Agent Configuration

### Model Selection

| Agent Type | Model | Reason |
|------------|-------|--------|
| Content generation | opus | Higher quality content |
| Orchestration | sonnet | Faster coordination |
| Validation | haiku | Quick checks, low cost |
| Research | opus | Complex analysis |

### Adding New Agents

1. Create `/.claude/agents/[agent-name].md`:
   ```yaml
   ---
   name: new-agent
   description: What this agent does
   tools: Read, Write, Edit
   model: opus
   version: 1.0.0
   last_updated: 2025-02-12
   ---
   ```

2. Document in CLAUDE.md agent registry

3. Add to appropriate workflow step

### Modifying Agent Tools

To change which tools an agent can use:

```yaml
tools: Read, Write, Edit, Bash
```

Available tools:
- `Read` - Read files
- `Write` - Create/overwrite files
- `Edit` - Edit existing files
- `Bash` - Run shell commands
- `Task` - Spawn sub-agents
- `AskUserQuestion` - User interaction (stuck agent only)

---

## Environment Variables

For NextJS project:

| Variable | Purpose | Example |
|----------|---------|---------|
| `NEXT_PUBLIC_DOMAIN` | Site domain | example.com |
| `LMS_API_KEY` | LMS integration | sk_... |
| `NEXT_PUBLIC_GA_ID` | Google Analytics | G-XXXXX |

Set in `.env.local`:
```
NEXT_PUBLIC_DOMAIN=example.com
LMS_API_KEY=your-key-here
```

---

## Quick Customization Reference

| To customize... | Modify... |
|-----------------|-----------|
| City batch size | config.json → workflow.citiesPerAgent |
| YMYL detection | CLAUDE.md → YMYL Niches list |
| Schema type | city-page-builder.md → schema section |
| Legal content | legal-templates/*.mdx |
| Agent behavior | agents/*.md |
| Validation rules | validation-agent.md |
| Error recovery | stuck.md |
