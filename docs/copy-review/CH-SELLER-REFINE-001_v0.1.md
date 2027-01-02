# CH-SELLER-REFINE-001 — Seller page reconciliation and refinement record

**Version:** 0.1  
**Status:** Implementation record — automated CI and Seller rendered regression passed; manual/live QA remains open  
**Date:** 2 January 2027  
**Scope:** `/services/seller-page`  
**Related sources:** Seller Source Document Package v1.1 (approved documentary master); PAGE-SELLER-001 v1.0; COPY-SELLER-001 v0.3; CONV-SELLER-001 v0.3; UX-SELLER-001 v0.3; COPY-SELLER-CHANGE-001 v0.3; Buyer package v1.0/v1.1 and current Buyer implementation.

## 1. Purpose

This record documents the Seller page's source reconciliation and the subsequent customer-perspective refinement. It does not replace the approved Seller source package or claim that operational dependencies, public claims, conversion integrations or live behaviour have passed final QA.

The user explicitly directed that the page be reconciled against its Seller source package, the Buyer package/current Buyer page and the additional customer-perspective review, then refined to match the Buyer page's more deliberate progression. The user also explicitly directed that the distress-selling pathway appear before the general Seller Assessment invitation.

## 2. Regression diagnosis carried forward

PR #9 reset the complete `BuyerPage.tsx` and `SellerPage.tsx` files to their pre-PR #7 versions rather than selectively reverting the requested copy/structure changes. This file-wide reset removed Seller page treatments that had been introduced in PR #7, including the full-width hero treatment and the visible Google Reviews CTA. The current Seller repair is therefore a deliberate reconstruction of the intended customer experience, not a further whole-file rollback.

## 3. Source reconciliation

The approved Seller package remains the source of the Seller journey's content inventory and constraints:

- One Seller page serves ordinary and distress selling contexts.
- The near-top distress link is navigation to the dedicated distress section, not a separate route or funnel.
- The Seller Assessment is a single unified assessment; ordinary/distress context remains user-selectable and correctable.
- The eight-stage selling process remains separate from the decision guidance.
- Seller human review is distinct from automated qualification or rejection.
- Seller proof must not borrow Buyer outcomes or imply unsupported Seller-specific results.
- Seller scope, authority, commercial terms and independent professional boundaries must remain clear.
- Seller-specific workflow, notification and CRM status rules are not inferred from Buyer.

The original approved PAGE-SELLER-001 package lists fourteen roles. The refined public page maps those roles into the shorter progression used by the current Buyer page, without dropping their substantive content:

| Refined Seller progression | Source roles represented |
|---|---|
| Hero with near-top distress anchor | 01–02 |
| The Selling Decision: What to Check Before You Commit | 03–05 consolidated |
| Why Classy Homes? — Customer Experience, Risk Management, Transaction Experience | 07 |
| Is This the Right Selling Approach for You? | 08 |
| Our Selling Process — eight stages | 06 |
| The Experience Should Speak for Itself — verified review destination | 09 |
| Distress Property Selling and its dedicated assessment action | 11–12 |
| Seller Assessment invitation | 10, moved after distress by later owner direction |
| FAQs | 13 |
| Closing prompt | 14 |

The later user-directed order supersedes the earlier package sequence for the current page presentation: the distress section and its contextual assessment entry precede the general Seller Assessment invitation. The source package remains preserved; this is a controlled implementation refinement, not an in-place rewrite of the approved package.

## 4. Customer-perspective refinement applied

The page now follows the Buyer page's progression:

1. Recognise the customer's situation and desired future state.
2. Consolidate the central decision considerations into one section.
3. Explain the Classy Homes approach through customer experience, risk management and transaction experience.
4. Clarify suitability and seller decision rights.
5. Explain the eight-stage process.
6. Provide relevant proof without overstating what generic reviews establish.
7. Explain the distress-selling pathway and its contextual assessment entry.
8. Invite the general Seller Assessment.
9. Resolve objections through FAQs.
10. Close with the same desired future state and primary action.

The three overlapping decision/representation/risk sections have been consolidated into **The Selling Decision: What to Check Before You Commit**. The Risk Management subsection under Why Classy Homes now explains how concerns are surfaced, clarified and directed for further checking or independent professional input, rather than repeating the decision checklist.

The Seller Experience content is shorter and does not reproduce the six-principle Royal Treatment list, which remains owned by the About page. Responsibilities and Decision Control are simplified and placed with the suitability explanation. The duplicate time-sensitive-sale CTA has not been retained.

## 5. UI and interaction changes

- Restored the full-width responsive Seller hero with the existing Seller hero asset and dark overlay.
- Restored the primary Seller Assessment CTA and secondary Speak With Us route in the hero.
- Restored the near-top distress anchor and made it point to the dedicated distress section.
- Restored the Google Reviews CTA as a visible button-style link, preferring the configured environment URL and falling back to the shared `allReviews` destination so the CTA does not disappear when the environment variable is unset.
- Preserved the one-page ordinary/distress assessment context and the ability to change context.
- Preserved the existing three-stage Seller Assessment, conditional distress questions, review/edit step, privacy acknowledgement, verification control, idempotent submission key, read-only preview behaviour and Seller-specific post-submission booking link.
- Preserved WhatsApp and telephone as distinct contact actions.
- Kept the distress CTA connected to the same Seller Assessment with distress context; no separate distress route or second assessment was introduced.

## 6. Claims and operational boundaries

The page continues to qualify proposed service modules and process detail. It does not claim that all Seller-service modules, staffing, review ownership, legal services, transaction procedures, response times, fees or commercial policies are established. General Google reviews are presented as general customer experiences, not as proof of Seller outcomes.

The Seller assessment destination, privacy configuration, Turnstile configuration, notification delivery, post-submission operations, live review destination and CRM status transitions remain subject to their own verification. This UI refinement does not activate or certify those external dependencies.

## 7. Acceptance evidence still required

- TypeScript, lint and production build.
- Rendered review at mobile, tablet and desktop widths.
- Hero image/overlay, text contrast and CTA hierarchy.
- Distress anchor scroll and contextual CTA entry.
- Modal open/close, focus handling, keyboard operation and answer persistence/editing.
- Ordinary/distress branch switching and hidden-answer exclusion.
- Privacy acknowledgement and verification configuration states.
- Read-only preview and successful/failed submission behaviour.
- Seller review CTA destination and external link behaviour.
- WhatsApp, phone and Seller booking handoffs.
- Manual accessibility review, including screen-reader behaviour.

**Current status:** Source reconciliation and code refinement are committed. Seller regression, static verification, website quality (typecheck/build), Contact and Buyer browser regressions, Buyer submission endpoint tests, database migration verification and SEO rendered verification all passed on PR #12 head `1086482f30ec7d0c7fb5cc9111d972eaf4b09904`. Manual keyboard/screen-reader QA and live-environment checks remain open. No deployment or release ZIP was produced.
