# Error Handling Guide

This document covers common errors, their causes, and solutions for the Service Website Generator system.

---

## Table of Contents

1. [Jina API Errors](#jina-api-errors)
2. [JSON Validation Errors](#json-validation-errors)
3. [Build Failures](#build-failures)
4. [Agent Failures](#agent-failures)
5. [Recovery Procedures](#recovery-procedures)

---

## Jina API Errors

### Rate Limiting (429)

**Error:**
```
HTTP 429: Too Many Requests
```

**Cause:** Too many API calls in short period.

**Solutions:**
1. Add delay between requests (1 second minimum)
2. Reduce parallel agent count
3. Check `config.json` for `jinaRateLimitMs` setting

**Prevention:**
```bash
# Add delay in location-generator
sleep 1
```

### Invalid API Key (401)

**Error:**
```
HTTP 401: Unauthorized
```

**Cause:** Invalid or expired Jina API key.

**Solutions:**
1. Verify API key is correct
2. Check key hasn't expired
3. Ensure key has necessary permissions
4. Get new key from Jina dashboard

### Timeout Errors

**Error:**
```
ETIMEDOUT or ESOCKETTIMEDOUT
```

**Cause:** Slow response from Jina or network issues.

**Solutions:**
1. Retry the request
2. Increase timeout value
3. Check network connectivity
4. Try at different time (less load)

---

## JSON Validation Errors

### Missing Required Fields

**Error:**
```
VALIDATION FAILED: locations.json
Missing required field: localFacts.landmarks
```

**Cause:** Agent didn't populate required field.

**Solutions:**
1. Re-run the failing agent
2. Check agent prompt includes all required fields
3. Verify source data exists

### Invalid Data Types

**Error:**
```
VALIDATION FAILED: city-pages/dallas-tx.json
Field 'coordinates.latitude' must be number, got string
```

**Cause:** Wrong data type in JSON.

**Solutions:**
1. Check source data format
2. Ensure agent parses data correctly
3. Fix manually and re-validate

### Schema Mismatch

**Error:**
```
Unexpected field: 'oldFieldName'
Missing field: 'newFieldName'
```

**Cause:** Outdated schema or agent using old field names.

**Solutions:**
1. Update agent to use current schema
2. Run validation-agent after changes
3. Check docs/CONFIGURATION.md for schema reference

### Doorway Content Detected

**Error:**
```
VALIDATION FAILED: Anti-Doorway check
Doorway content detected: "vibrant city known for"
```

**Cause:** Generic AI-generated content in city page.

**Solutions:**
1. Re-run city-page-generator with specific landmarks
2. Verify locations.json has localFacts populated
3. Check landmark research was successful

---

## Build Failures

### TypeScript Errors

**Error:**
```
Type 'string | undefined' is not assignable to type 'string'
```

**Cause:** Missing type guards or undefined values.

**Solutions:**
1. Add null checks
2. Provide default values
3. Use optional chaining (`?.`)

**Example Fix:**
```typescript
// Before
const title = city.seo.title

// After
const title = city.seo?.title ?? 'Default Title'
```

### Import Errors

**Error:**
```
Module not found: Can't resolve '@/components/Header'
```

**Cause:** Missing file or incorrect path.

**Solutions:**
1. Verify file exists at path
2. Check tsconfig.json path aliases
3. Ensure component was created by core-builder

### CSS/Tailwind Errors

**Error:**
```
Unknown utility class: 'bg-primary'
```

**Cause:** Custom class not defined.

**Solutions:**
1. Check tailwind.config.js for custom colors
2. Verify design-system.css is imported
3. Extend Tailwind theme in config

### Memory/Build Timeout

**Error:**
```
FATAL ERROR: CALL_AND_RETRY_LAST Allocation failed - JavaScript heap out of memory
```

**Cause:** Too many pages or large data.

**Solutions:**
1. Increase Node memory: `NODE_OPTIONS="--max-old-space-size=4096"`
2. Split build into chunks
3. Reduce page count

---

## Agent Failures

### Context Overflow

**Error:**
```
Agent context limit exceeded
```

**Cause:** Too much data passed to agent.

**Solutions:**
1. Split work into smaller batches
2. Use orchestrator pattern (like design-generator)
3. Pass file paths instead of full content

### Agent Not Found

**Error:**
```
Unknown agent: 'tester'
```

**Cause:** Using parent orchestrator's agents instead of project-specific.

**Solutions:**
1. Check `.claude/agents/` for available agents
2. Use `stuck` agent instead of generic `tester`
3. Read project CLAUDE.md for correct workflow

### Tool Permission Denied

**Error:**
```
Tool 'Bash' not permitted for agent 'validation-agent'
```

**Cause:** Agent trying to use tool not in its `tools:` list.

**Solutions:**
1. Add tool to agent frontmatter
2. Use different agent with correct tools
3. Split task between agents

---

## Recovery Procedures

### Partial Completion Recovery

If a workflow fails partway through:

1. **Check Progress:**
   - List files in working directory
   - Check which JSON files exist
   - Identify last successful step

2. **Resume from Checkpoint:**
   - Skip completed steps
   - Pass existing files to remaining agents
   - Only regenerate failed outputs

3. **Example Recovery:**
   ```
   ✅ locations.json exists
   ✅ service-schema-template.json exists
   ❌ city-pages/*.json - only 5 of 25 created

   Resume: Run city-page-generator for remaining 20 cities
   ```

### Full Reset

If data is corrupted:

1. Delete generated files:
   ```bash
   rm -rf city-pages/
   rm -rf state-compliance/
   rm locations.json
   rm service-schema-template.json
   ```

2. Keep design files (if valid):
   ```bash
   # Keep /design/ folder
   ```

3. Re-run workflow from Step 1

### Invoking Stuck Agent

When you can't recover automatically:

1. Invoke `stuck` agent with context
2. Provide:
   - Error message
   - What was being processed
   - What's already completed
3. Let user decide: retry, skip, or abort

---

## Error Prevention Checklist

Before starting a workflow:

- [ ] Jina API key is valid
- [ ] Working directory exists
- [ ] Sufficient disk space
- [ ] Node.js memory configured
- [ ] All agent files present
- [ ] Config values set in config.json

During workflow:

- [ ] Run validation-agent after each data step
- [ ] Check JSON files before passing to next agent
- [ ] Monitor for rate limit warnings
- [ ] Save progress periodically

After completion:

- [ ] Run `npm run build` to verify
- [ ] Check for 404s (missing pages)
- [ ] Validate all internal links
- [ ] Test on local server

---

## Quick Reference

| Error Type | First Action |
|------------|--------------|
| API 429 | Add delays, reduce parallelism |
| API 401 | Check API key |
| Validation fail | Re-run generating agent |
| Build fail | Check TypeScript errors |
| Agent fail | Invoke stuck agent |
| Context overflow | Split into smaller batches |
| Memory error | Increase Node heap |

---

## Getting Help

If errors persist:

1. Check this document first
2. Review agent documentation
3. Invoke `stuck` agent for user input
4. Check CHANGELOG.md for recent changes
