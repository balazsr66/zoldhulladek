# Repository agent instructions

## SEO skills

Before modifying public-facing pages, routing, metadata, or content, read and apply `.agents/skills/seo-audit/SKILL.md` and the relevant skills below. Include an SEO impact review in the change summary.

- Routes, navigation, URL changes, internal links: `.agents/skills/site-architecture/SKILL.md`.
- Repeated templates, service-area/location pages, bulk content: `.agents/skills/programmatic-seo/SKILL.md`.
- JSON-LD or business/page facts that affect schema: `.agents/skills/schema-markup/SKILL.md`.
- Analytics, lead forms, conversion events, attribution: `.agents/skills/analytics-tracking/SKILL.md`.

Upstream references to `schema` and `analytics` map to the latter two local skills. Other related skills are optional references, not installed dependencies. Read relevant bundled references as needed. Verify time-sensitive SEO advice against current primary documentation; skill heuristics are not universal ranking requirements.

## Change checklist

Check direct HTTP status, initial and rendered content, unique titles/descriptions, canonical consistency, robots directives, sitemap coverage, crawlable links, heading hierarchy, mobile behavior and performance. Preserve existing URLs or provide permanent redirects. Keep structured data consistent with visible, verified facts. Never fabricate reviews, locations, keyword volumes or analytics. Do not mass-produce city-name variations.

Use the existing Vue/Vite stack unless an approved plan calls for a change. Run `npm run build` for application changes. Distinguish source checks, live checks, lab measurements and field data in reports. Do not treat successful HTTP responses as proof of Google indexation.

## Current approval boundary

The requested setup and audit authorize skills and documentation only. Do not implement SEO-AUDIT.md recommendations, alter application functionality, change public content, redesign, deploy, or change analytics configuration until the user approves the audit and implementation scope. Later explicit approval governs the approved work; do not repeatedly request approval already given.
