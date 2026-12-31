# CH-REC-001 — Source integrity and CRM provenance

Status: implementation evidence supplement, 31 December 2026.
Scope: independent source comparison, cumulative package integrity, CRM source provenance.
This record does not replace approved standalone documents or establish new business requirements.

## Verified corrections

| Source | Historical cumulative package | Corrected artifact |
| --- | --- | --- |
| CONV-SERVICES-001 v0.2 approved | Services v1.0: 3/222 source blocks represented | Services v1.2: complete standalone annex, 222/222 blocks verified |
| QA-SERVICES-001 v0.1 approved | Services v1.0: 483/487 | Services v1.2: complete standalone annex, 487/487 |
| PAGE-SELLER-001 v1.0 approved | Seller v1.0: 1/176 | Seller v1.1: complete standalone annex, 176/176 |
| RESEARCH-SELLER-001 v1.0 approved | Seller v1.0: 1/443 ordered matches; 2 exact blocks present | Seller v1.1: complete standalone annex, 443/443 |
| QA-SELLER-001 v1.0 approved | Seller v1.0: 52/53 | Seller v1.1: complete standalone annex, 53/53 |

The correction artifacts preserve the historical package and append the complete authoritative standalone records. They are not new substantive approvals. They have not been deployed.

## Outstanding independent comparison

- Buyer v1.0: standalone research v0.3 has 342/342 exact blocks present, but only 263 ordered matches under the recorded sequence comparison. Do not claim exact ordered equivalence. Other current Buyer standalone sources still require direct comparison.
- Homepage v1.7 and About v2: the independent standalone sets have not been recovered. Current cumulative packages are not independent evidence of their own equivalence.
- Contact v1.1: preserve the previously recorded source-control exceptions; verify any missing approval/control material against the actual standalone records before closing.
- Services and Seller: preserve the historical cumulative baselines and the full-source correction artifacts. Remaining standalone documents, if recovered, must be compared individually rather than inferred from the package title.

## Dashboard and CRM provenance

Buyer v1.0 and Contact v1.1 require direct review of thirteen original Dashboard/CRM design and production documents. Their individual identifiers, filenames, versions and authoritative locations remain unverified. SRC-001–005 are a separate historical source archive and must not be treated as the thirteen-document inventory.

Repository evidence establishes the following operational boundaries only:

- Buyer, Seller and Contact assessment records are distinct from the De Rawlings inspection-specific leads workflow.
- A successful intake receipt is not proof of canonical CRM lead creation.
- Notification delivery, operational review and canonical lead qualification are separate outcomes.
- The existing inspection-specific leads schema must not be widened or reused for unrelated assessment journeys without source-authorised mapping.
- Existing operational submission reporting must not be relabelled as canonical CRM conversion reporting.

No canonical lead schema, identity merge rule, status mapping, event dictionary or dashboard metric definition is approved by this evidence supplement. The actual source records must establish those rules. Do not invent thirteen document identities or mark their reconciliation complete.

## Closure criteria

1. Recover each remaining standalone source and compare all ordered paragraphs and table rows against its cumulative package.
2. Record source identity, version, SHA-256, historical package version, exact discrepancy and controlling correction.
3. Identify all thirteen Dashboard/CRM documents individually and establish their approved versions and provenance.
4. Map each source-authorised event, identifier, record type, status, permission and reporting definition to implementation and tests.
5. Verify the resulting changes through build, typecheck, database replay and journey-specific regression tests.

External owner/legal review is not an implementation gate under the owner's existing instruction. Missing documentary authority, however, is not permission to invent implementation rules. Production deployment and external provider verification remain separate operational tasks.
