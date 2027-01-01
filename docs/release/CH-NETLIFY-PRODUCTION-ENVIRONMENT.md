# Classy Homes production environment configuration

Project: Classy Homes Production
Supabase project ref: kmknrjiybqvtagqxkywt
Hosting: Netlify (confirmed by the repository's Netlify Functions and the published Privacy Policy)
Production origin: https://classyhomes.classygroups.com

This is an environment-variable checklist, not a secret store. Do not commit actual secret values to GitHub or paste them into source files.

## Supabase project

Set these as Netlify server-side environment variables for the production deploy context:

- SUPABASE_URL=https://kmknrjiybqvtagqxkywt.supabase.co
- SUPABASE_SERVICE_ROLE_KEY=<service-role key copied directly from the production Supabase API settings>

The service-role key must be server-only. Never prefix it with VITE_ and never expose it to browser code.

## Shared Cloudflare Turnstile

Create/confirm a Turnstile widget whose hostname allowlist includes classyhomes.classygroups.com.

- TURNSTILE_SECRET_KEY=<server-side Turnstile secret>

Set the same public Turnstile site key in the frontend variables below. The site key is public; the secret key is server-only.

## Contact assessment — Supabase Edge Function

Server-side Edge Function secrets:

- CONTACT_ALLOWED_ORIGIN=https://classyhomes.classygroups.com
- TURNSTILE_SECRET_KEY=<same server-side Turnstile secret>
- CONTACT_RATE_LIMIT_PEPPER=<new high-entropy random secret>
- CONTACT_SUBMISSIONS_ENABLED=true (set only after all checks and privacy approval)

Frontend build variables:

- VITE_CONTACT_SUBMISSION_URL=https://kmknrjiybqvtagqxkywt.supabase.co/functions/v1/contact-assessment
- VITE_CONTACT_TURNSTILE_SITE_KEY=<public Turnstile site key>

The contact-assessment function is not deployed/activated yet because its required secrets are not configured. Keep submission disabled until then.

## Buyer and Seller assessment — Netlify Functions

The repository implements these endpoints as Netlify Functions:
- /.netlify/functions/buyer-submit
- /.netlify/functions/seller-submit

Both require a Redis-compatible REST rate-limit service. The code now prefixes Buyer and Seller rate-limit keys separately, so one Upstash Redis REST database can be shared safely by both.

Server-side Netlify variables:

- BUYER_SUBMISSION_ENABLED=true
- BUYER_ALLOWED_ORIGINS=https://classyhomes.classygroups.com
- BUYER_PRIVACY_VERSION=<approved published privacy notice version>
- BUYER_RATE_LIMIT_URL=<Upstash Redis REST URL>
- BUYER_RATE_LIMIT_TOKEN=<Upstash Redis REST token>
- SELLER_SUBMISSION_ENABLED=true
- SELLER_ALLOWED_ORIGINS=https://classyhomes.classygroups.com
- SELLER_PRIVACY_VERSION=<approved published privacy notice version>
- SELLER_RATE_LIMIT_URL=<same Upstash Redis REST URL>
- SELLER_RATE_LIMIT_TOKEN=<same Upstash Redis REST token>
- TURNSTILE_SECRET_KEY=<same server-side Turnstile secret>
- SUPABASE_URL=https://kmknrjiybqvtagqxkywt.supabase.co
- SUPABASE_SERVICE_ROLE_KEY=<production service-role key>

Frontend build variables:

- VITE_BUYER_SUBMISSION_ENABLED=true
- VITE_BUYER_TURNSTILE_SITE_KEY=<public Turnstile site key>
- VITE_BUYER_PRIVACY_VERSION=<same approved published privacy notice version>
- VITE_BUYER_PRIVACY_URL=https://classyhomes.classygroups.com/privacy-policy
- VITE_BUYER_PRIVACY_ACK=I have read the Classy Homes Privacy Policy and acknowledge how my information will be used to handle my property enquiry.
- VITE_SELLER_TURNSTILE_SITE_KEY=<public Turnstile site key>
- VITE_SELLER_PRIVACY_VERSION=<same approved published privacy notice version>
- VITE_SELLER_PRIVACY_URL=https://classyhomes.classygroups.com/privacy-policy
- VITE_SELLER_PRIVACY_ACKNOWLEDGEMENT=I have read the Classy Homes Privacy Policy and acknowledge how my information will be used to handle my property enquiry.

Important: the current Privacy Policy page still labels itself a working draft and says it is subject to legal review. Do not set the submission-enable flags to true or invent a privacy version/acknowledgement until the policy and exact assessment acknowledgements have been approved. The endpoint code is already present and QA-tested, but production activation is gated on these approved values and the rate-limit/Turnstile credentials.

## Inspection submission

The production Supabase Edge Function submit-lead has now been deployed and is ACTIVE. Its internal notification recipient was reconciled to classyroofing.co@gmail.com, the previously specified receiving inbox. It records notification rows as suppressed pending approved email bodies/provider activation; it does not send mail. The intended sender address inspection@classygroups.com is not activated as a sending identity in this step.

## Resend — intentionally on hold

Do not enable any notification worker or set the dispatch-enable flags yet. When the owner is ready, the following still need approval/configuration:
- RESEND_API_KEY
- approved sender identity/domain and sender addresses
- buyer and seller internal recipients
- approved buyer/seller notification copy
- buyer Calendly booking URL
- secure CRM record URL templates
- worker authentication secrets

No real emails are being sent by the currently deployed inspection endpoint; notification records are suppressed.

## Netlify setup steps

1. Open the Classy Homes site in Netlify.
2. Go to Site configuration → Environment variables.
3. Add the server-side values above to the Production deploy context. Mark credentials as sensitive/secret where Netlify offers that option.
4. Add the VITE_ variables as build variables for the Production deploy context. These are embedded in the browser bundle, so only use public values.
5. Do not enable Buyer/Seller/Contact submissions until the approved privacy wording/version and all security credentials are in place.
6. Trigger a production deploy after the variables are saved.
7. Verify the deployed bundle uses the production Supabase project and test each endpoint with synthetic data. Do not submit real customer data during QA.

## Current blockers

The following values/actions must come from the account owner or the relevant provider dashboards:
- Cloudflare Turnstile site key and secret.
- Upstash Redis REST URL and token.
- Production Supabase service-role key, copied directly into Netlify.
- Owner review of the published privacy policy and the exact Buyer/Seller acknowledgement wording/version.
- Netlify environment-variable access and a production deploy trigger.

No production credentials are committed to this repository.
