# SEO audit — ÖkoRendszer / zoldhulladek.com

Date: 2026-12-02. Scope: repository source, production build and unauthenticated production HTTP checks. Business inferred from visible copy: Budapest-area bozótirtás and telektisztítás, with green-waste handling by agreement; goal: qualified calls and quote requests.

## Executive assessment

No blanket crawl block was found. The homepage, privacy page, robots.txt and sitemap are publicly reachable. Titles, descriptions, canonical tags and Organization JSON-LD already exist. HTTP and www redirect correctly. It would be inaccurate to attribute low traffic to missing SEO basics across the board.

The strongest observed limitations are client-rendered main content, interaction-only FAQ answers, and one commercial page covering several intents with short service descriptions. These are improvement opportunities, not proof of the cause of low traffic. No Search Console or analytics exports were available: zero traffic, index exclusion, weak rankings, backlink scarcity and Google penalties are all unverified. Establish that baseline before committing to a large rebuild or content rollout.

No application source, functionality, public content or design was changed. Recommendations below require approval.

## Method and limitations

- Read routing, Vite build plugins, entry HTML, public crawler files, page/layout components and analytics integration. Applied the five installed skills and local SEO guidance.
- `npm run build` passed: two HTML outputs; main JS 193.32 kB / 66.94 kB gzip, CSS 41.87 kB / 7.70 kB gzip. These are local build sizes, not production CWV scores.
- Production HTTP probes used curl and PowerShell on the audit date. Web fetch could not access the homepage, but direct HTTPS checks succeeded; the fetch limitation is not a site outage.
- Production JS asset hash differs from the local build. Source-specific findings must be confirmed against the deployed render before attributing production effects.
- No authenticated GSC, GA4, Vercel dashboard, Google Business Profile, backlink dataset, real-device rendering, Lighthouse or CrUX measurement was available in this audit. Mobile layout and rendered Googlebot parity remain verification tasks. No keyword volumes or analytics numbers are estimated.

## Verified findings

### 1. Crawlability and indexability: good baseline, index status unknown

Production `/`, `/adatvedelmi-tajekoztato`, `/robots.txt` and `/sitemap.xml` returned 200. Robots allows all agents and points to the correct HTTPS sitemap. The sitemap contains exactly the two intended routes. A probe at `/seo-audit-missing-404` returned 404, so no universal SPA soft-404 fallback was observed. Homepage response has no X-Robots-Tag block; repository HTML has no noindex. Neither permission to crawl nor sitemap presence guarantees indexation.

Action: inspect both URLs in GSC, including live test, last crawl, indexed HTML, selected canonical, Page indexing reasons, manual actions and security reports. Verify sitemap submission there. Priority P0 diagnostic; potentially high impact if a real block is found.

### 2. Rendering: main content depends on JavaScript

`src/main.js` uses `createApp(...).mount`, not hydration. Initial `index.html` has a logo/navigation shell without the commercial H1 or body content. The local build preserves this shell; production raw homepage likewise contains no H1. `vite.config.js` creates a privacy HTML file with distinct metadata, but does not prerender its body. This is CSR with static metadata, not SSR or full static generation.

Google can render JavaScript, so CSR is not an automatic indexing failure. It does add rendering dependency and delays discovery of body content and links. After approval, evaluate build-time prerendering of these mostly static routes while preserving Vue interactions. Full runtime SSR is not necessarily needed. Acceptance: raw HTML includes route-specific H1, core content and internal links; rendered DOM remains consistent; contact flow still works. Priority P1, medium/high potential impact.

### 3. FAQs omit content until interaction

`src/components/layout/Faq.vue` initializes `openIndex` to 0 and uses `v-if="openIndex === i"` for answers. Only the first answer exists in the initial rendered DOM; pricing and waste-handling answers require clicks. Search engines should not be expected to click through the accordion.

After approval, retain all answers in HTML/DOM using an accessible disclosure pattern, keeping the existing appearance. Acceptance: all four answers are available without interaction in prerendered and rendered HTML. P1; medium content-discovery impact. FAQ schema is not a substitute for accessible content and no rich-result uplift is promised.

### 4. Canonicals and URL variants

Initial production canonical is self-referencing on both intended routes. `src/router/index.js` updates title, description, canonical and social tags on navigation; the privacy build plugin provides correct initial privacy metadata. HTTP homepage and HTTPS www homepage return 308 to `https://zoldhulladek.com/`.

Verified edge cases: `/adatvedelmi-tajekoztato/` returns 404; `/adatvedelmi-tajekoztato.html` returns 200. The latter is a duplicate entrypoint risk; router has no matching `.html` route, and afterEach derives canonical directly from `to.path`. Rendered behavior on that alias is untested. After approval, redirect both variants to the extensionless canonical and ensure router canonical logic only uses recognized routes. P2, low impact on acquisition because this is the privacy page. Preserve genuine 404s for unknown paths.

### 5. Titles, descriptions, headings and language

Homepage title is “Bozótirtás és telektisztítás Budapest | ÖkoRendszer”; description states service, geography, machine capability and quote CTA. H1 in Hero.vue closely matches that intent. Privacy has distinct initial and client metadata. HTML declares Hungarian (`lang="hu"`). No multilingual/hreflang requirement is evident.

Source has one H1 per route and H2 section / H3 subsection patterns. No major heading hierarchy defect was found. Existing titles are a strength; do not rewrite them merely to hit arbitrary character counts. Validate snippets and CTR using query-specific GSC data before changes. P2 ongoing QA.

### 6. Structured data

`index.html` contains parseable Organization JSON-LD with stable @id, legal name, URL, phone, email, Budapest address and social profiles. Schema is present; lack of rich results would not prove it broken. No LocalBusiness or Service node is defined in the inspected source. This is an enhancement opportunity rather than a crawl blocker.

P2: verify business facts and whether the address is customer-facing; consider an appropriate LocalBusiness subtype and Service information only where supported by visible content. Keep one stable business identity. Validate Schema.org syntax and any eligible Google feature with Rich Results Test. Never add invented ratings, opening hours, locations or guarantees.

### 7. Architecture and internal links

Router defines only homepage and privacy page. Header/footer section anchors support the single-page experience; footer links to privacy and privacy links home. Service cards in Services.vue are descriptions, not dedicated destinations. No existing service-page orphan issue can be claimed because such pages do not exist. Hash anchors do not create separately indexable service landing pages.

P1 content planning: consider distinct service pages only for distinct intent and sufficient original content. Link from homepage service descriptions, relevant case studies and related service copy with descriptive anchors. Preserve the homepage as the broad local service overview. Add each approved canonical destination to the sitemap. Avoid unnecessary deep hierarchy.

### 8. Mobile responsiveness and performance

Verified positives: viewport meta, responsive breakpoints, responsive hero image sources, high-priority hero preload, local font preload, modern image formats and lazy images below the fold. Hero video opens on demand and uses smaller mobile files, so full video sizes must not be counted as initial-page download weight.

Potential risks requiring measurement: async stylesheet loading in vite.config.js may cause flashes or layout shifts; animations and client startup may delay content visibility. Desktop videos range from about 14–86 MB and mobile videos about 1.3–6 MB, affecting playback after interaction. These are not verified CWV failures.

P1 measurement: run mobile and desktop PageSpeed Insights, inspect any CrUX field data, then Lighthouse traces and actual mobile devices. Target good field p75 LCP ≤2.5 seconds, INP ≤200 ms and CLS ≤0.1. Lab tests cannot establish real-user INP. Test 320/375/390/768 px widths, menu, form, FAQ, image comparison and modal, including keyboard focus, tap targets and overflow. Fix only measured bottlenecks; retain image optimizations. No responsiveness pass or performance score is claimed.

### 9. Landing-page quality and intent coverage

Verified strengths: specific service/region H1, machinery explanation, before/after imagery, process section, phone/email contact, quote form, pricing factors and waste-handling FAQ. Services.vue uses one short description per service; geography remains “Budapest és környéke.” Current content is useful but offers limited detailed service and location evidence.

P1: add owner-verified scope/exclusions, access requirements, what happens to arisings, quote inputs (area, vegetation, slope, access, photos), and real project descriptions with permission. State actual coverage instead of implying every settlement is served. Pricing explanations can be useful without invented price ranges. Domain name suggests green waste while primary positioning emphasizes clearance: this is a possible intent mismatch, not a technical domain penalty. Confirm whether standalone waste collection is actually sold before targeting it.

### 10. Search Console and analytics

`src/App.vue` includes Vercel Analytics. No explicit lead-success, phone-click or email-click analytics events were found. No GA4/GTM or HTML Google verification marker was found; this does NOT prove GSC is absent, since DNS verification requires no application tag. Dashboard activation and collected traffic are unverified. Missing GA4 does not itself reduce rankings.

P0: owner checks existing GSC domain property and verification before creating anything; submit the sitemap if needed. Export Search Performance by date, query, page, device and country for the available history (ideally up to 16 months), separating brand/non-brand and Hungary. Check Vercel organic referrers and landing pages. Use consistent closed date windows.

After approval, instrument quote success only after successful API response, phone clicks and email clicks; distinguish click intent from completed calls/leads. Capture page and CTA placement, never names, email addresses, phone values or message text. Choose existing Vercel capability or an approved analytics platform and evaluate consent/privacy requirements before activation. Validate no double counting or events for failed forms. P1 measurement, no direct ranking benefit claimed.

## Hypotheses, not established causes of low traffic

- Google may not have indexed the commercial page, or may have incomplete rendered content. Resolve with URL Inspection and indexing reports.
- Page may be indexed but lack relevance/depth for service-specific queries. Resolve with impressions, query/page mapping and manual Hungarian SERP review.
- Search demand may be seasonal or mismatched to waste-collection expectations. Resolve with query history and validated demand research.
- Local competition, weak business-profile presence, few genuine reviews or weak inbound links may limit discovery. Profile and link records were not supplied; no deficiency is asserted.
- Tracking may undercount actual discovery or leads. Resolve dashboard activation and end-to-end event validation.
- CWV may be weak. No field or lab evidence supports a failure claim yet.

## Keyword and content opportunities — unvalidated candidates

No search volumes, ranking positions or traffic forecasts are supplied. Validate intent with Hungarian search results, GSC queries and optionally Keyword Planner before allocating content budget.

- “bozótirtás Budapest”: local commercial hiring intent; homepage currently covers it. Consider `/bozotirtas` only if a detailed page adds distinct value; avoid competing titles and duplicated copy.
- “telektisztítás Budapest”, “telektisztítás árak”: service and price-evaluation intent. Candidate `/telektisztitas` with scope, quote factors and original examples.
- “gépi bozótirtás”, “bozótirtás meredek területen”: capability/access intent. Expand real machine limitations and verified project evidence before deciding on a separate page.
- “zöldhulladék elszállítás Budapest”: potentially separate collection intent, including municipal information needs. Target a dedicated page only if the business actually provides that standalone service; clearly distinguish private paid work from municipal collection.
- Service + actual nearby settlement: consider only after confirming coverage and having meaningful local case evidence. Do not generate a municipality matrix by swapping place names.

Programmatic SEO is premature for the current two-route site. First pilot one or two original service pages, then assess indexing, qualified enquiries and maintenance capacity. Original projects and accurate scope matter more than page count.

## Prioritized implementation plan (pending approval)

1. **P0 — establish facts; owner/SEO analyst; small effort.** GSC verification, indexing diagnosis, sitemap status, analytics activation check and baseline export. Deliver explicit indexed/not-indexed evidence and any real blockers. Escalate a proven blocker before content work.
2. **P1 — make content reliably available; developer; medium effort.** Prototype prerendering without redesign; preserve metadata, schema and interactions; render all FAQ answers without clicks. Acceptance: meaningful initial HTML for both routes, route parity, successful build, functional contact flow and Google live-test render.
3. **P1 — measure and fix performance; developer; medium effort.** Collect PSI/CrUX and lab traces, verify mobile behavior, address demonstrated LCP/CLS/interaction problems. Acceptance: recorded before/after measurements under matching conditions, no regression in core flows. Do not promise field gains before enough real-user data exists.
4. **P1 — service evidence and pilot content; owner + content editor; medium effort.** Confirm actual service territory and deliverables; approve one or two differentiated service briefs and real project material. Developer connects routes, links, metadata and sitemap. Acceptance: distinct intent, original evidence and useful quote guidance; no fabricated facts or doorway pages.
5. **P1 — lead measurement; developer + owner; small/medium effort.** Approve event/provider plan and test successful form, failed form, phone and email interactions. Acceptance: one correct event per action, no personal data, reliable organic landing-page reporting.
6. **P2 — URL consistency and schema; developer; small effort.** Normalize privacy aliases, validate structured data and consider accurate local-service semantics. Acceptance: one-hop permanent redirects, self-canonicals, valid supported markup and preserved true 404s.
7. **P2 — local authority; owner; ongoing.** Inspect the real Google Business Profile, verify name/contact/service-area consistency, gather authentic project evidence and invite honest customer feedback without incentives. Earn relevant supplier/community mentions; do not buy links or invent offices. Current profile state is unknown.
8. **P3 — expand only from evidence; SEO/content owner; ongoing.** Review indexing after deployment and use 28-day and year-over-year comparisons where available. Prioritize actual non-brand queries already earning impressions and pages producing qualified enquiries. Scale service-area content only with genuine demand and unique local value.

## Success measures and approval scope

Track canonical commercial URLs indexed, non-brand impressions/clicks, query-specific CTR, organic landing-page leads and lead quality. Separate desktop/mobile and branded/non-branded patterns; account for seasonality. Do not set percentage growth promises without a baseline. Technical acceptance is distinct from ranking success.

Approval should identify which numbered implementation items may proceed. This audit does not authorize public content edits, deployments, analytics activation or business-profile changes. Remaining owner inputs are GSC/analytics evidence, actual service coverage, standalone waste-service availability and approved project facts.

## Primary guidance

- [Google JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics): Google renders JS, but app-shell content depends on rendering; use real links and correct HTTP status codes.
- [Google Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals): measure loading, interaction and layout stability using real-world metrics; optimization does not guarantee rankings.
- Installed skill source and review details: `.agents/skills/PROVENANCE.md`.
