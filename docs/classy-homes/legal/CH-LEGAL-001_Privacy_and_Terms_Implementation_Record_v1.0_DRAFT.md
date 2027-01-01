# CH-LEGAL-001 — Privacy and Terms Implementation Record

**Version:** 1.0  
**Status:** IMPLEMENTED AS DRAFT — NOT APPROVED FOR PUBLICATION  
**Date:** 29 December 2026  
**Branch:** implementation/remaining-website-pages

## 1. Confirmed business information

The following information was supplied or confirmed by the business owner for this implementation:

- Public business/entity name: Classy Homes.
- Office address: No. 3 Omoku Close, Off Nembe Close, Rumuibekwe Housing Estate, Port Harcourt, Rivers State, Nigeria.
- General and privacy contact email: inspection@classygroups.com.
- Telephone contact: +234 803 600 5330.
- WhatsApp contact: +234 706 314 1555.
- Initial privacy-request owner: Perry; the designated email recipient will be the user, who will ensure requests reach the responsible person.

The address formatting follows the approved Contact page source wording and the user's supplied address confirmation.

## 2. Implemented website components

- Public route `/privacy-policy`.
- Public route `/terms-of-use`.
- Shared public footer with legal links and business contact details.
- Global public-route consent interface.
- Necessary, analytics and advertising/marketing preference categories.
- Version and timestamp fields on saved consent decisions.
- Preference update entry point in the footer.
- Analytics event collection remains disabled unless analytics consent is recorded.
- Buyer and Seller attribution/event collection now checks analytics consent.
- Withdrawal of analytics consent clears relevant visitor, attribution and journey identifiers from browser storage.

## 3. Technical facts and limitations

The repository contains a first-party tracking client that sends zero-PII events to the Supabase `track-event` Edge Function. Its visitor, session and journey identifiers and attribution data are only created/sent when the analytics preference is enabled.

The codebase search did not identify active Google Analytics, Google Tag Manager or Meta Pixel scripts. This is a repository finding, not proof that no such scripts are injected through deployment configuration, a tag manager, hosting layer or external account.

Netlify and Supabase are used by the current implementation. Resend is referenced as an intended transactional email provider, but its production activation and actual data flow remain to be verified. The legal wording therefore identifies it as intended and subject to activation verification.

The consent interface stores preferences locally in the browser. It does not yet write a server-side consent audit record. Marketing preference is captured separately but no advertising pixel is currently wired by this implementation. Before introducing advertising technology, verify the preference gate and add any required consent evidence and vendor-specific controls.

## 4. Publication restrictions

Both legal routes are marked noindex and the pages identify themselves as working drafts. They must not be treated as approved legal notices or published as final policy until:

1. Nigerian legal counsel reviews the Privacy Policy and Terms of Use.
2. The proposed retention schedule is approved by management and counsel.
3. The actual third-party provider, transfer, subprocessor and hosting details are confirmed.
4. The public contact details and registered business identity are checked against authoritative company records.
5. The consent categories and legal bases are reviewed against the actual processing and applicable law.
6. The consent implementation is functionally verified, including withdrawal and optional-tag blocking.
7. The final approved policy version and effective date are recorded.

## 5. Outstanding approvals

- Confirm the precise legal name/registration form and any applicable registration identifier for Classy Homes.
- Confirm who formally owns privacy requests and who is the operational backup.
- Approve retention periods and exceptions.
- Confirm cross-border processing locations and provider contractual safeguards.
- Confirm the final legal basis for each processing purpose.
- Confirm whether any third-party scripts or tags are injected outside the repository.
- Confirm whether marketing communications are sent and the opt-in/opt-out mechanism used.
- Legal approval of governing law, dispute forum, liability and consumer-rights clauses.

## 6. Change control

This is a new implementation record. It does not amend or replace CH-DOC-001 through CH-DOC-005 or any approved page package. The legal pages are new draft content and require controlled legal and business approval before publication.
