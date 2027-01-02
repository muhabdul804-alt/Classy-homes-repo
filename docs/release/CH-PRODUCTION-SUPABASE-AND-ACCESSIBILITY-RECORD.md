# Production Supabase and accessibility release record

Date: 2027-01-01
Repository: muhabdul804-alt/Classy-homes-repo
Branch: implementation/remaining-website-pages

## Production Supabase project

- Project: Classy Homes Production
- Project ref: kmknrjiybqvtagqxkywt
- Region: eu-west-1
- Status at setup: ACTIVE_HEALTHY
- API URL: https://kmknrjiybqvtagqxkywt.supabase.co
- Database engine: PostgreSQL 17
- Publishable key: retrieve from Supabase project API keys; do not use a service-role key in browser code.

The repository migration set at the audited branch revision was applied sequentially to the fresh production database. The 45 migration scripts in supabase/migrations were applied successfully. A duplicate batch of the first ten migration-history rows was created during the initial migration pass; the ten duplicate metadata rows were removed after verifying that their corresponding schema changes had already succeeded. No application data rows were deleted.

Read-only post-migration inspection found 50 public tables. RLS is enabled on every listed public table. Seed rows are limited to the expected roles, capabilities, development/unit inventory and GDE registry. No customer, assessment or lead records were inserted.

The production project has the track-event Edge Function deployed and active (version 3, verify_jwt=false, matching the existing consent-gated anonymous event endpoint) and the submit-lead Edge Function deployed and active (version 2, verify_jwt=false). The submit-lead function now requires the server-side secret INSPECTION_INTERNAL_RECIPIENT; the owner-confirmed receiving inbox has not yet been supplied, so submissions remain gated. It writes suppressed notification records only; it does not send email. The other Edge Functions have not been deployed:
- contact-assessment requires CONTACT_ALLOWED_ORIGIN, TURNSTILE_SECRET_KEY, CONTACT_RATE_LIMIT_PEPPER and an explicit CONTACT_SUBMISSIONS_ENABLED decision.

- contact-notifications requires worker secret, dispatch enablement, Resend API key and sender/reply configuration. Resend remains intentionally on hold.

Do not enable live form submission or notifications until those dependencies are configured and verified.

## Frontend deployment environment

The production project's URL and publishable key are available. The hosting provider for classyhomes.classygroups.com is not connected to the current tools, so its build environment cannot be changed from this session. Configure these public frontend variables in the hosting provider's production environment and trigger a fresh deployment:

- VITE_SUPABASE_URL=https://kmknrjiybqvtagqxkywt.supabase.co
- VITE_SUPABASE_ANON_KEY=<production Supabase publishable key>

Never expose SUPABASE_SERVICE_ROLE_KEY or other server-side secrets in VITE_ variables or browser code.

The frontend currently also requires a production VITE_CONTACT_SUBMISSION_URL and Turnstile site key for the Contact assessment. Those must remain unset / submission disabled until the corresponding Edge Function and external Turnstile configuration are ready. Buyer and Seller assessments are implemented as Netlify Functions, not Supabase Edge Functions; their production activation is separately documented in CH-NETLIFY-PRODUCTION-ENVIRONMENT.md and requires Netlify variables, Turnstile, Upstash Redis and approved privacy text/version. The property inspection endpoint and Buyer/Seller submission endpoints must likewise be pointed at verified production endpoints before public submission is enabled.

## Database security observations

Post-migration Supabase security advisors reported:
- 12 RLS-enabled assessment/outbox/review/claim tables with no direct RLS policies. These tables are intentionally inaccessible to anon/authenticated clients and accessed through server-side service-role functions. Preserve this boundary.
- 17 SECURITY DEFINER functions executable by authenticated users. Several are expected capability-gated CRM operations, but the list must be reconciled against the approved role/capability model before public launch. Do not blanket-revoke them without checking application flows.

The security advisor findings are recorded, not waived. Run and review the advisor again after all Edge Functions and Auth settings are configured.

## Automated CI evidence

On commit 8cd2ddbd5273b9c66498ab15dac0ab018dbccf32, all nine GitHub Actions workflows completed successfully:
- Static verification
- Website quality
- Buyer browser regression
- Buyer submission endpoint tests
- Seller regression
- Contact browser regression
- Contact notification tests
- SEO rendered verification
- Database migration verification

The browser regression run produced the contact-browser-evidence and public-copy-rendered-audit artifacts. These are automated browser/accessibility checks, not a manual screen-reader certification.

The subsequent hero-media code changes triggered a fresh set of CI runs. Their results must be checked on the final branch head before release.

## Manual keyboard and screen-reader acceptance procedure

Manual testing is still required. Use the following procedure on the deployed production candidate with test accounts and synthetic form data only.

### Keyboard-only pass

1. Open each public page at 390px and desktop width. Reload with a fresh session and do not use a mouse.
2. Use Tab and Shift+Tab to traverse the entire page. Confirm every interactive control receives a visible focus indicator and focus order follows visual/reading order.
3. Activate links and buttons with Enter; activate native buttons with Space. Confirm no control requires a pointer.
4. On GDE, use Tab to reach each situation card, Enter/Space to expand and collapse, and verify aria-expanded changes and focus remains stable.
5. On De Rawlings, repeat for every accordion group, the inspection modal and all five form stages. Verify Escape closes the modal where designed, focus returns to the opener, and focus cannot escape an open modal.
6. On Buyer, Seller and Contact assessments, complete every stage using keyboard only. Use Back and each review Edit control. Confirm entered answers persist and focus moves to the newly displayed stage heading.
7. Check cookie preferences: open, navigate controls, toggle choices, save, reopen, and confirm saved state. Verify no keyboard trap.
8. Check sticky service navigation, footer links, WhatsApp links and map link. Confirm visible focus is not obscured by sticky headers or overlays.
9. Record browser, OS, viewport, tester, date, pass/fail and any defect with route and exact control.

### Screen-reader pass

Test at minimum:
- NVDA + Firefox or Chrome on Windows.
- VoiceOver + Safari on macOS/iOS where available.

For every route:
1. Navigate by headings and landmarks. Confirm one clear H1, meaningful heading hierarchy, main/navigation/footer landmarks and descriptive page titles.
2. Navigate links and buttons using the screen reader's element lists. Confirm names describe their purpose without relying on visual position.
3. Test every accordion. Confirm its accessible name, expanded/collapsed state, and relationship to the controlled panel. Hidden panel content must not be announced while collapsed.
4. Test form labels, required state, instructions, errors and success/pending messages. Confirm errors are associated with their fields and are announced after validation.
5. Test the multi-stage forms. Confirm stage changes are announced, focus moves to the new heading, Back and Edit controls are distinguishable, and entered values remain available.
6. Test the privacy dialog/region and preference controls. Confirm the user can reach and operate every choice and return to the page without losing context.
7. Check media: decorative background videos/images must be hidden from assistive technology; the property tour video must have its meaningful accessible label and native controls.
8. Check the map iframe title and the external map link.
9. Log the screen reader and version, browser and version, device/OS, route, test steps, result, and evidence. File and fix every critical or serious issue before sign-off.

Acceptance requires both keyboard and screen-reader passes to be completed and signed by a human tester. Automated axe results do not substitute for this procedure.

## Media integration status

The nine supplied authentic assets have been packaged with the intended public/media paths in classy-homes-public-media.zip. The assets are not yet committed to GitHub because the available GitHub connector supports text-file operations only and exposes no binary upload operation. The media-referencing page changes must not be considered fully verified until those exact files are committed and the resulting browser checks confirm successful media loading.

Intentional repeated source assets are retained. The Buyer hero asset is also the Services hero background as requested.


## Pass 4 correction — current release evidence, 1 January 2027

This section supersedes stale statements above where they conflict with the current release branch and owner-confirmed details.

- The production Supabase project kmknrjiybqvtagqxkywt exists. Its project URL and publishable browser key are present in .env.production.example; this is not evidence that every hosting environment variable or external function secret is configured.
- The owner-confirmed receiving inbox for property inspection notifications is classyroofing.co@gmail.com. The production INSPECTION_INTERNAL_RECIPIENT secret/configuration and actual delivery must be verified separately; do not describe the recipient identity as unknown or claim delivery is active.
- The authentic public media files are committed in the release branch under public/, including the supplied video, hero, review and property feature assets. The solar feature mapping uses overview-gallery-111.png as a URL-safe identical alias for overview-gallery #111.png. This image is not gallery item 11. The Drive-provided gallery item 11 remains absent from the current gallery source.
- The GDE hero is a static image; the guided-tour video remains on the De Rawlings property page. The first five gallery entries are videos and the current gallery is being reconciled to four visible cards in a two-column grid at mobile and desktop widths.
- The automated nine-workflow PR verification is confirmed on the exact Pass 4 head recorded in PR #5. Automated axe/browser checks are not manual keyboard or screen-reader certification.
- The hosting preview/deployment tied to the exact PR head is not yet evidenced. Do not merge or claim live production verification until that preview is identified and reviewed. External provider secrets, email delivery and human accessibility sign-off remain separate release gates.
