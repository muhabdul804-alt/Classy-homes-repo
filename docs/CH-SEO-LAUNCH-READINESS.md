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
