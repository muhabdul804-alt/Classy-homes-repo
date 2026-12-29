# CH-LEGAL-002 — Proposed Data Retention Schedule

**Version:** 1.0  
**Status:** PROPOSAL FOR MANAGEMENT AND LEGAL REVIEW — NOT APPROVED  
**Prepared:** 29 December 2026  
**Applies to:** Classy Homes website, enquiry, assessment, inspection and connected operating systems

## 1. Purpose

This proposal gives management and Nigerian legal counsel a concrete starting point for category-specific retention decisions. The periods below are proposed review values, not statements of current company policy, legal minimums or implemented deletion behaviour.

Retention must be based on the purpose of collection, applicable legal obligations, legitimate claims, operational needs and the data subject's rights. A documented legal hold or other lawful retention exception may override routine deletion, with restricted access and periodic review.

## 2. Proposed schedule

| Record category | Proposed retention after last meaningful activity | Proposed action at expiry | Review considerations |
|---|---:|---|---|
| Unconverted general enquiries and leads | 24 months | Delete or irreversibly anonymise, unless a documented reason to retain remains | Whether the person is still engaged, repeat enquiries, dispute/claim needs |
| Buyer and Seller assessment submissions that do not progress | 24 months | Delete or anonymise the assessment and linked personal identifiers | Assessment sensitivity, customer follow-up expectations, legal basis |
| Inspection requests and related coordination records | 24 months after request closure | Delete or anonymise, subject to transaction conversion or claim hold | Disputes, property access/security, transaction progression |
| Customer/contact records for an active relationship | Relationship duration plus 24 months | Review and delete/anonymise when no continuing purpose exists | Ongoing services, repeat business, complaints, legal claims |
| Transaction, contract, payment and conveyancing records | 7 years after transaction/relationship closure | Secure deletion after counsel confirms no longer required | Applicable tax, company, contract, property and limitation requirements |
| Anonymous analytics events | 13 months | Delete or aggregate irreversibly | Analytics purpose, provider capabilities, consent and minimisation |
| Visitor, session and journey identifiers | 13 months maximum | Delete identifiers and linked attribution | Need for longitudinal measurement; shorten if feasible |
| Attribution and campaign parameters | 13 months | Delete or aggregate | Campaign measurement need; no personal form answers in analytics |
| Transactional email delivery logs | 12 months | Delete or retain minimal delivery evidence | Dispute handling, security and provider retention |
| Application/security logs | 12 months | Delete or aggregate, subject to incident/legal hold | Security monitoring, incident response, provider log limits |
| Administrative audit logs | 24 months | Delete or archive with restricted access | Accountability, privileged actions, legal and security needs |
| Authentication/security records | Account lifetime plus 24 months | Delete or anonymise after account closure, except documented security/legal holds | Account abuse, investigations, access-control history |
| Consent and policy-version evidence | While the relevant processing continues, plus 6 years after withdrawal/expiry | Securely delete after counsel confirms no continuing evidential need | Proof of choice, applicable limitation periods and legal requirements |
| Privacy/data-subject request records | 6 years after closure | Secure deletion, subject to legal hold | Evidence of response and dispute/complaint handling |

## 3. Safeguards and operating rules

1. The periods are proposals only. Do not configure production deletion jobs until approved.
2. The retention clock should be tied to a defined event (for example, last meaningful activity, request closure, transaction closure or account closure), not merely record creation.
3. Data should be minimised at collection. Retention is not a reason to collect unnecessary information.
4. Records subject to a legal hold, active dispute, investigation or other documented lawful exception must be excluded from routine deletion.
5. Where full deletion is not appropriate, consider irreversible anonymisation or restricted archival.
6. Deletion must account for primary records, related records, exports, backups and processor-held copies, subject to technical capabilities and applicable law.
7. Deletion actions should be auditable without retaining the deleted personal information in the audit record.
8. Analytics must not contain names, phone numbers, email addresses or assessment answers.
9. Review this schedule at least annually and when services, systems, legal requirements or processing purposes materially change.

## 4. Decisions required

Management and counsel should approve or amend:

- Each proposed period and its triggering event.
- Whether the proposed seven-year transaction period is appropriate for all transaction record types.
- Whether six years is appropriate for consent and privacy-request evidence.
- Any separate periods for unsuccessful inspection requests, complaints, litigation or regulated records.
- Whether analytics identifiers should be retained for less than 13 months.
- Who owns each retention category and who authorises legal holds.
- The deletion/anonymisation process and verification evidence.

## 5. Implementation status

No production retention or deletion schedule is claimed to be active by this proposal. The website and backend must be audited for actual retention settings, provider log retention, backups and deletion capabilities before the schedule is operationalised.
