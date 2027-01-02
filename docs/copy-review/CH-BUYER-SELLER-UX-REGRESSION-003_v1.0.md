# CH-BUYER-SELLER-UX-REGRESSION-003 — PR #9 restoration impact and next repair plan

**Date:** 2 January 2027  
**Status:** Evidence review and proposed repair scope — no Buyer/Seller UI changes made  
**Current main baseline:** `5feda9cfd1916436eb1ad1468f88e0e673bc164d`

## 1. Finding: PR #9 did more than restore the specific copy/structure issue

PR #9, “Restore Buyer and Seller page structures”, was merged at `279744cff73c13f2984356f656f22d7da6032787`. Its description explicitly says it restored `BuyerPage.tsx` and `SellerPage.tsx` exactly to their pre-PR #7 versions at `b9ca815fd90842824a8ae44c7d10ae81c6391f9c`, with no other files changed.

That means the reset was file-wide for both page components, not a targeted reversal of only the unwanted copy/section changes. PR #7 had changed both page files for multiple reasons. PR #9 therefore reverted all of PR #7's changes within those two files, including the Seller hero wrapper and customer-review CTA treatment. It did not revert PR #7's unrelated changes to other files (for example, shared navigation, Contact assessment layout and property gallery).

PR #10 subsequently reworked Buyer/Seller copy and structure on top of the PR #9 restored files. It did not fully restore the PR #7 Seller hero treatment or the review CTA fallback/button treatment.

## 2. What is present now (main)

### Buyer
- The Buyer hero is a full-width section with a background image and overlay.
- Buyer Assessment remains a modal and is opened from the hero, distress and assessment CTAs.
- The Transaction Experience details remain interactive disclosure elements.
- The Google Reviews CTA is present as a button-style `btn-ghost` link.
- The current copy/section architecture is the PR #10 editorial version, not a literal preservation of the PR #7 version.

### Seller
- The Seller Assessment modal and its three-stage form remain interactive; ordinary/distress context selection, conditional questions, review, privacy acknowledgement and verification controls are present in source.
- The hero is currently constrained inside a `max-w-5xl` page wrapper rather than using the full-width responsive wrapper introduced by PR #7. This is the likely source of the reverted hero treatment.
- The Customer Experiences section only renders its review link when `VITE_CLASSY_GOOGLE_REVIEWS_URL` is configured. The current implementation does not import/use the shared `allReviews` fallback that PR #7 added.
- Even when the environment URL is present, the current link is styled as `text-link`, not the button-style CTA introduced in PR #7.
- The current section data array has four entries. It combines the selling decision and representation/risk content into one section, and it does not preserve the approved 14-role Seller page sequence in full.

## 3. Seller source structure that must be restored/reconciled

The approved Seller UX specification in Seller Source Package v1.1 identifies this exact 14-role sequence:

1. Hero — seller situation recognition.
2. Near-top distress-selling anchor.
3. Real property-selling decision.
4. Trustworthy representation.
5. Where sellers can lose clarity or control.
6. A more informed approach to selling.
7. Classy Homes Seller Experience.
8. Responsibilities and Decision Control.
9. Relevant Seller proof.
10. Seller Assessment invitation.
11. Dedicated Distress Property Selling section.
12. Distress-seller next step.
13. FAQs.
14. Closing prompt and global footer.

The current main implementation preserves the eight-step selling approach and several later sections, but it does not preserve the full separate section progression. In particular, sections 4 and 5 are compressed into section 3, and the dedicated distress-seller next step is combined with the distress explanation instead of having its own handoff. This makes the visitor journey less progressive and hides distinct decision questions that the source architecture deliberately separates.

## 4. Proposed repair scope — not yet implemented

### A. Restore the correct responsive shell and hero
- Rebuild the Seller hero as a full-width responsive section, matching the intended visual system without copying Buyer copy or changing Seller messaging.
- Preserve the supplied Seller hero asset and dark overlay.
- Keep the primary Seller Assessment action, secondary Contact route and near-top distress anchor visible and logically grouped.
- Check desktop, tablet and mobile widths; heading wrapping, image crop, contrast, CTA visibility and anchor offset.

### B. Restore the full 14-role Seller progression
- Reintroduce the separate decision, trustworthy representation and clarity/control-risk sections using the controlling Seller package.
- Keep the eight-stage selling process separate from Seller Experience and suitability/decision-control content.
- Keep Seller Experience and Responsibilities/Decision Control separate.
- Keep the Customer Experiences proof section before the Seller Assessment invitation.
- Keep the dedicated distress section and a separate distress-seller next-step CTA.
- Preserve FAQs and the closing prompt.
- Do not transfer Buyer-specific inventory, booking/email or assessment logic into Seller.

### C. Restore the review CTA correctly
- Restore the shared Google Reviews destination fallback used by PR #7, while retaining the configured environment URL as the preferred destination where appropriate.
- Render a visible, button-style CTA, not a conditional text-only link that silently disappears when an environment variable is absent.
- Keep the review section's general-proof qualifier and do not imply Seller-specific transaction outcomes from generic reviews.

### D. Reconcile all Seller interactions, not just their appearance
- Test hero, assessment, distress and closing CTAs for correct entry origin and context.
- Verify the popup opens from each intended CTA, can close, traps/restores focus correctly, and does not lose entered answers on stage navigation.
- Verify ordinary/distress branching, conditional fields, review/edit, validation, privacy acknowledgement, Turnstile and disabled-preview behaviour.
- Confirm successful submission state and booking handoff are distinct from the actual booking; verify no Buyer workflow leaks into Seller.
- Test WhatsApp and telephone actions independently and verify their destinations before claiming live handoff.
- Check keyboard-only use, focus order, accessible names, reduced-motion/responsive behaviour and manual screen-reader flow.

### E. Buyer parity and regression check
- Preserve the current working Buyer modal, disclosure interactions, CTA attribution and review button while checking the approved Buyer UX.
- Identify any missing Buyer interaction that was actually present in the pre-PR #7 baseline or required by the approved UX. Do not make speculative redesigns or replace working interactions.
- Compare PR #7, PR #9, PR #10 and current main at component/interaction level before changing either page.

## 5. Acceptance evidence required

- A source-to-section map for all 14 Seller roles and every approved source block.
- A component-level change list identifying precisely which PR #7 behaviours are restored and which PR #10 editorial changes remain.
- Browser regressions at mobile, tablet and desktop widths, including CTA destinations and popup/accordion/conditional-form interaction.
- Screenshot evidence for hero, proof CTA, section progression, distress handoff and assessment popup.
- Typecheck, lint, production build, public-copy checks, Buyer/Seller browser regressions and accessibility automation.
- No ZIP, deployment or publication is part of this repair unless the owner separately requests it.

## 6. Guardrail

This review does not authorise a new Seller copy rewrite or an unapproved business workflow. The next Seller implementation should restore missing source-backed sections and UI behaviour, preserve the owner's requested natural progression and repetition reduction, and make any proposed copy edits explicit for review rather than silently substituting them.
