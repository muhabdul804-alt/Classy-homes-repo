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

- VITE_SUPABASE_URL=https://kmknrjiybqvtagqxkywt.supabase.co
- VITE_SUPABASE_ANON_KEY=<public anon key copied from the production Supabase API settings>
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

Important: the Privacy Policy is now published as CH-PRIVACY-2027-01-v1.0, effective 1 January 2027. The Buyer and Seller assessment privacy acknowledgements and final submission configuration still require verification before their submission-enable flags are set to true. The endpoint code is present and QA-tested, but activation remains gated on the remaining approved values and the rate-limit/Turnstile credentials.

## Inspection submission

The production Supabase Edge Function `submit-lead` is deployed and ACTIVE. The owner-confirmed internal receiving inbox is `classyroofing.co@gmail.com`; the function source now records that address directly. The intended sender address is `inspection@classygroups.com`. The function continues to create suppressed notification records only; it does not send email while Resend is on hold.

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


## Plain-language owner setup: where each value comes from

You do not need to send any secret values to ChatGPT. Enter them directly into the relevant provider dashboard and tell me when the setup is complete. I can then test the endpoints without seeing the secrets.

### A. Cloudflare Turnstile keys

1. Sign in to Cloudflare.
2. Open Turnstile and choose **Add widget**.
3. Name it `Classy Homes Production`.
4. Add the hostname `classyhomes.classygroups.com` (add any other production hostname only if the site will actually use it).
5. Choose the **Rest of World** region for the Nigerian audience and use Managed mode unless the owner has a reason to choose another mode.
6. Create the widget and copy its **Sitekey** and **Secret key**.
7. Put the Sitekey into the public `VITE_...` build variables in Netlify. Put the Secret key into server-side Netlify variables and Supabase Edge Function secrets as specified above. Never put the Secret key in a `VITE_` variable or in GitHub.

Cloudflare explains the distinction: the Sitekey is public and the Secret key is used by the server to validate visitor tokens.

### B. Upstash Redis credentials

1. Sign in to the Upstash Console.
2. Open Redis and choose **Create Database**.
3. Name it `classy-homes-production-rate-limit`.
4. Choose a production region appropriate for the Netlify function runtime; keep the database in the same broad region as the app's server-side workload where practical.
5. Open the new database and go to **Connect → REST**.
6. Copy the HTTPS REST endpoint and the Standard token.
7. Add them as `BUYER_RATE_LIMIT_URL`, `BUYER_RATE_LIMIT_TOKEN`, `SELLER_RATE_LIMIT_URL` and `SELLER_RATE_LIMIT_TOKEN` in Netlify Production. Both functions can share the same database because their key prefixes are separate.

Do not use the Read Only token: the rate limiter needs to increment and expire counters.

### C. Production Supabase service-role key

1. Open the Classy Homes Production project in Supabase.
2. Go to **Project Settings → API Keys** (or the API settings page, depending on the dashboard layout).
3. Copy the public `anon` key into Netlify as `VITE_SUPABASE_ANON_KEY` (this key is designed for browser use and relies on RLS for protection).
4. Find the server-side `service_role` secret key.
5. Copy it directly into Netlify as `SUPABASE_SERVICE_ROLE_KEY`.
6. Do not paste the service-role key into chat, commit it to GitHub, or place it in a browser-visible `VITE_` variable.

The project URL is already known and is listed above; you do not need to find it again.

### D. Supabase Edge Function secrets

For Contact assessment, open the production project's **Edge Function Secrets** page and add the Contact-specific secrets listed above. The shared Turnstile secret must be available to the Contact function. Generate a separate long random value for `CONTACT_RATE_LIMIT_PEPPER`; it is not a password you receive from a provider.

### E. Netlify variables

1. Open the Classy Homes site in Netlify.
2. Go to **Site configuration → Environment variables**.
3. Add the server-only values under the **Production** deploy context.
4. Add the public `VITE_` site keys and configuration values as build variables under **Production**.
5. Save the values and trigger a new production deploy only when the owner is ready for the controlled production test.

You do not need to share screenshots containing secrets. If you want me to check the setup, share only the variable names that you added (not their values) and confirm that the production deploy has completed.

Official setup guides:
- Cloudflare Turnstile widget creation: https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/
- Upstash REST endpoint and token: https://upstash.com/docs/redis/features/restapi
- Supabase Edge Function secrets: https://supabase.com/docs/guides/functions/secrets
- Netlify environment variables and deploy contexts: https://docs.netlify.com/build/environment-variables/overview/

## Current blockers

The following values/actions must come from the account owner or the relevant provider dashboards:
- Cloudflare Turnstile site key and secret.
- Upstash Redis REST URL and token.
- Production Supabase service-role key, copied directly into Netlify.
- Owner review of the published privacy policy and the exact Buyer/Seller acknowledgement wording/version.
- Netlify environment-variable access and a production deploy trigger.

No production credentials are committed to this repository.


## Netlify free-domain review deployment

The owner has chosen to defer custom-domain production hosting and the full production provider configuration. The first review deployment will use Netlify's free `.netlify.app` domain so Perry can review the site. No custom-domain DNS or production-domain activation is required for that review. A read-only/content review build can be published from Netlify without enabling the submission integrations. Buyer, Seller, Contact and inspection submissions, notifications and production tracking should be treated as not yet activated for the preview until the required environment variables, allowed origins and provider credentials are configured for the exact Netlify preview hostname. Do not mark those external integrations as production-ready merely because the static site is visible on the free domain.
