# Public copy reconciliation ledger — 31 December 2026

Scope: implementation/remaining-website-pages. Baseline verified: 7827df613bdc3f5e02964c66b8b088696397d93b (8/8 push workflows). This ledger records implementation inventory, not source approval.

| Group | Inspected implementation | Governing source | Closure |
|---|---|---|---|
| De Rawlings | property.ts: development facts, hero, suitability, overview, features, location, configurations, pricing, investment, why Classy Homes, inspection, availability, FAQs, final conversion, referral | CH-DOC-002 v1.1 archive; original source precedence required | Open: exact paragraph comparison and 14-section rendered order |
| Homepage | 14 rendered section identifiers from hero through final CTA | COPY-HOME-001 v1.2; PAGE-HOME-001 v1.1; later v1.7 package located | Open: approved baseline has 13 sections; suitability/risk/process additions require controlled reconciliation |
| Buyer | FAQ, decision, criteria, risks, principles, process, assessment | COPY-BUYER-001 v1.1, locked package | Open: newly added FAQ wording and all sections require source comparison |
| Seller | sections, assessment, distress, FAQ, final CTA | locked Seller package | Open: compare all copy and FAQ additions |
| Services | category/service inventory, process, FAQ, final CTA | latest Services package to verify | Open: compare all copy |
| About | dynamic section and stage arrays | About package | Open: compare all copy |
| Contact | six approved sections plus new FAQ | COPY-CONTACT-001 v0.1 | Open: FAQ explicitly authorized, full source comparison |
| GDE | introduction, eight situation cards, CTA | CH-DOC-002 and GDE package | Open: exact copy and route comparison |
| Privacy | 12 numbered sections | governing legal source not established in this pass | Open: legal approval |
| Terms | 13 numbered sections | governing legal source not established in this pass | Open: legal approval |
| Thank-you | reference, next steps, preferences, assistance | CH-DOC-002 / thank-you source | Open: exact copy and conditional states |
| Cross-page | routes, CTA destinations, service names | CH-DEC-001 and WCD/CPD register | Open: full reconciliation |

CI is not source conformance. Do not mark pages closed until source version, exact text, omissions, deviations, authorized additions, rendered order and CTA destinations are verified. Newly authored FAQ copy is an authorized direction, not silently treated as verbatim approved source. No production or main changes.

## Source-comparison pass 31 December 2026

| Group | Comparison evidence | Result |
|---|---|---|
| De Rawlings | DOC-002 CH-COPY-0677 onward, supplied complete property copy: 12 numbered source sections, including hero, buyer identity, overview, features, location, configurations, pricing, investment, assurance, inspection, availability and FAQs. Implementation includes separately authorized referral section. | Section inventory compared. Buyer identity has been superseded by user-directed suitability framing. Exact paragraph and placement comparison remains open; supplied archive wording is not uniformly approved. |
| Homepage | Package v1.7 contains COPY-HOME-001 v1.2. Compared hero, trust, journeys, services, property discovery, why, reviews, experience, founder, location, FAQ, closing and footer inventory. Implementation adds suitability, risk and process sections. | Structural difference confirmed. Additions are user-directed, not silently attributed to COPY-HOME-001. Exact copy audit remains open. |
| Buyer | COPY-BUYER-001 v1.1 contains 13 public sections and 11 approved FAQ entries. Implementation contains those 13 sections and 11 FAQ entries plus two user-authorized FAQs. Source FAQ wording for no matching property, fees, distress and legal boundaries checked against implementation. | FAQ inventory and selected exact wording reconciled; full body audit remains open. |
| Seller | Locked package v1.0 incorporates COPY-SELLER-001 v0.3. Compared 14-role order, ordinary/distress separation, eight-stage process and nine proposed FAQ entries. Source comparison found four wording deviations: proposed human-contact wording, decision-control bridge, distress-process heading and closing CTA punctuation. Restored source-qualified process wording, distress heading and closing CTA at ed9ab204. The decision-control bridge is explicitly pending owner review in COPY-SELLER-001 v0.3 and is withheld at 3796356 after the static publication-boundary test caught its premature inclusion. Source-marked internal release annotations remain non-public. Two user-authorized additional FAQs remain separately attributed. | Structural inventory reconciled. Source explicitly labels process and FAQ release conditions; do not classify as operational verification. Full exact copy remains open. |
| Services | Package v0.9 incorporates approved COPY-SERVICES-001 v0.2. Compared six categories, individual service headings and all seven approved FAQ entries. Implementation has the seven source FAQs plus one user-authorized combined-service FAQ. | FAQ wording matches source. Full category/service copy remains open. |
| About | Current implementation includes dynamic section/stage arrays and user-directed risk philosophy. | Source inventory established; exact comparison pending. |
| GDE | Eight situation cards and introduction/CTA landmarks identified. | Exact copy and route comparison pending. |
| Legal | Privacy has 12 numbered sections; Terms has 13. | Structure inventoried only; governing legal approval remains open. |
| Thank-you | Reference, next steps, preferences and assistance identified. | Conditional state and exact copy comparison pending. |

Source comparison is not approval of publication or operational readiness. Do not infer that a source archive's supplied wording has final authority where its status is explicitly qualified.

## Interrupted public-copy continuation — 31 December 2026

Resumed on the implementation branch. Contact: restored source office address, normal hours and seventh FAQ topic. Buyer: restored source paragraph boundaries in FAQs, process and assessment. About: restored transaction assurance CTA. Homepage: restored omitted five-area Transaction Assurance Framework explanation and four founder narrative paragraphs. Seller: restored source hero section title. Regression tests added and corrected to match the source-backed Contact hours and Buyer literal paragraph separators.

Additional source comparison: all 49 qualifying GDE strings and all 113 About content strings checked were found in the respective sources. De Rawlings: 190 of 205 qualifying strings were found in the inspected DOC-002 archive range; 15 require provenance reconciliation, including user-directed suitability framing. These are string-presence checks, not proof of full paragraph fidelity or publication approval. Seller pending-owner-review copy remains withheld; legal governing approval remains unresolved. No production deployment was performed.
