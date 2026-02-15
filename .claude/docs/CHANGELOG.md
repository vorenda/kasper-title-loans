# Changelog

All notable changes to the Service Website Generator system are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2025-02-12

### Added

#### New Agents
- **stuck.md** - Human escalation agent for unrecoverable errors or decisions
  - Uses AskUserQuestion tool
  - Presents 2-3 actionable options
  - Returns structured decisions to parent orchestrator

- **validation-agent.md** - JSON schema validation between workflow steps
  - Validates locations.json, city-pages/*.json, service-schema-template.json
  - Includes Anti-Doorway content detection
  - Reports blocking errors vs warnings

#### Documentation
- **docs/ERROR-HANDLING.md** - Comprehensive error handling guide
  - Jina API errors and solutions
  - JSON validation error messages
  - Build failure troubleshooting
  - Agent failure recovery procedures

- **docs/CONFIGURATION.md** - Configuration and customization guide
  - YMYL niche detection customization
  - Legal template management
  - Schema type configuration
  - TypeScript interface definitions

- **docs/CHANGELOG.md** - This file

#### Configuration
- **config.json** - Centralized configuration values
  - Workflow settings (citiesPerAgent, maxCities)
  - API settings (rate limits, timeouts)
  - Validation rules
  - SEO parameters
  - Build configuration

### Changed

#### Agent Updates
- All 17+ agents now have standardized frontmatter:
  - `version: 1.0.0`
  - `last_updated: 2025-02-12`
  - Consistent `model:` declarations

- **lead-capture-builder.md**
  - Fixed duplicate HTML root elements issue
  - Minimal layout no longer includes `<html>` or `<body>` tags
  - Uses simple div wrapper as route group layouts should

- **nextjs-core-builder.md**
  - Fixed NextJS version reference (16 → 15)
  - Added ISR configuration (revalidate = 86400)
  - Added loading.tsx skeleton patterns
  - Added proper error.tsx with error boundary
  - Added generateStaticParams examples

- **nextjs-orchestrator.md**
  - Fixed NextJS version reference (16 → 15)

### Model Standardization

| Agent Type | Model |
|------------|-------|
| Content generation (city-page-generator, location-generator) | opus |
| Page builders (homepage-builder, city-page-builder, etc.) | opus |
| Orchestrators (design-generator, nextjs-orchestrator) | sonnet |
| Validation (validation-agent) | haiku |
| Human escalation (stuck) | sonnet |

---

## [0.9.0] - 2024-12-22

### Initial Release

- Core workflow with 9-step process
- 17 specialized agents
- Anti-Doorway architecture
- State Silo URL structure
- Neural Mesh internal linking
- YMYL compliance support
- Legal template system

---

## Upcoming

### Planned for 1.1.0
- [ ] Image optimization pipeline
- [ ] Preview/draft mode
- [ ] Multi-language (i18n) support
- [ ] Build verification agent

### Planned for 1.2.0
- [ ] Rollback capability with git checkpoints
- [ ] Content deduplication checks
- [ ] Performance profiling

---

## Migration Notes

### Upgrading from 0.9.0 to 1.0.0

1. **Update agent files:**
   All agents now require `version:` and `last_updated:` in frontmatter.

2. **Fix minimal layout:**
   If you have custom minimal layouts, remove `<html>` and `<body>` tags.
   The root layout handles these.

3. **Add new agents:**
   Copy `stuck.md` and `validation-agent.md` to your agents folder.

4. **Create config.json:**
   Copy the config.json template and adjust values.

5. **Update NextJS references:**
   Change any "NextJS 16" references to "NextJS 15".

6. **Add loading states:**
   Consider adding loading.tsx files to dynamic routes.

---

## Version History

| Version | Date | Major Changes |
|---------|------|---------------|
| 1.0.0 | 2025-02-12 | Error handling, validation, config centralization |
| 0.9.0 | 2024-12-22 | Initial release |
