# Classy Homes SEO launch readiness — controlled draft

Status: technical preparation only. No indexing, public launch or external-service activation is authorised by this file.

## Implemented correction
The SEO hook now writes an absolute canonical URL once, rather than prefixing an already absolute production canonical with the preview origin. Route-specific Open Graph/Twitter image tags are removed before applying the next route's metadata; an image is emitted only when an approved URL is supplied. The existing global noindex behaviour remains unchanged.

## Candidate public routes
| Route | Current role | Launch treatment |
|---|---|---|
| / | Homepage | Candidate indexable |
| /about | About | Candidate indexable after publication authorisation |
| /services | Services | Candidate indexable |
| /services/buyer-page | Buyer | Candidate indexable |
| /services/seller-page | Seller | Candidate indexable |
| /contact | Contact | Candidate indexable |
| /gde | Guided discovery | Candidate indexable |
| /gde/de-rawlings | Property | Candidate indexable after authentic asset verification |

## Exclusions
Do not include /privacy-policy, /terms-of-use, /services/buyer-page/thank-you, /contact/assessment, /contact/assessment/thank-you, /thank-you, redirect aliases, /admin or /admin/* in the launch sitemap without a controlled decision. Legal pages remain noindex while drafts. Confirmation and assessment states remain non-indexable. The deferred /properties route must not be invented.

## Remaining launch checks
- Reconcile every candidate title, description, canonical, structured data and social field against its approved SEO source.
- Confirm the canonical production origin and route inventory; verify preview URLs never become canonicals for production pages.
- Supply approved social images or record an explicit fallback. Do not invent image URLs.
- Validate the generated production HTML, canonical self-reference, robots directive and sitemap/robots consistency.
- Keep robots.txt disallow-all and the current noindex implementation until explicit publication authorisation.
- Do not activate analytics, notifications, submission services or deployment as part of SEO preparation.
- Final search indexing, Search Console submission and public crawl validation occur only after the authorised production release.

## Dependency boundary
The Seller proposed role-08 bridge remains explicitly pending owner review in the locked source package. Legal pages require qualified legal approval. Authentic media must be supplied and verified. This document does not override those source or release controls.


## Technical reconciliation and automated verification

Prelaunch crawl policy: robots.txt disallows all and does not advertise a sitemap. The active sitemap contains no URLs because every route remains noindex. Functional and draft routes use noindex/nofollow and omit JSON-LD. Candidate public routes receive neutral WebPage data; the homepage also identifies the WebSite. About retains its source-specific Organization/WebPage graph. Do not publish a populated sitemap while the same routes remain blocked.

Static CI checks route coverage, noindex, canonical/social implementation and robots/sitemap agreement. Dedicated rendered SEO CI checks all 14 public routes for unique metadata, canonical and social parity, JSON-LD page identity and stale structured data. Browser verification tests the hydrated SPA head; it does not establish that initial HTTP HTML contains route-specific metadata.

## Source approval boundaries

- Homepage: current title and description match the source candidate; that source makes them provisional pending keyword research and final approval.
- About: title and description match SEO-001; the approved social image remains pending.
- Contact: current title and description match the values in the locked Contact package, but its SEO section labels them proposed and subject to review.
- Services: the approved SEO specification requires keyword research and approved copy before final title and description. Existing metadata is provisional.
- Buyer: approved PAGE-BUYER-001 reserves final metadata for SEO-BUYER-001; existing neutral metadata remains provisional.
- Seller: SEO-SELLER-001 v0.2 is complete review, not final approval. Its candidate metadata requires current research, copy approval and verified geography.
- GDE and De Rawlings: existing source-derived descriptive metadata requires final reconciliation against the governing SEO source before publication.

At authorised launch, reconcile final metadata against approved source documents, supply or explicitly approve a social-image fallback, verify crawler-visible production HTML, then change indexing directives, robots and sitemap together. Re-run all SEO tests on the release commit.
