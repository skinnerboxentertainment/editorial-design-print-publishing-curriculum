# Scripts

Validation, link checking, bibliography generation, and content indexing tools.

## Planned Scripts

- `check-links.js` — Verify all external URLs in the resource index
- `validate-json.js` — Validate canonical JSON against schema
- `generate-index.js` — Build searchable indexes from resource records
- `check-duplicates.js` — Detect duplicate resources across sections
- `build-site.js` — Generate static documentation site

## Usage

```bash
node scripts/check-links.js
node scripts/validate-json.js data/editorial_design_print_publishing_instructional_system.json
```

## Requirements

- Node.js 18+
- npm packages specified in package.json (to be created)
