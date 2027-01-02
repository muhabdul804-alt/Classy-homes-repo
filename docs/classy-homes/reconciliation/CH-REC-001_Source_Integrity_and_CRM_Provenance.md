# CH-REC-001 — Source integrity and CRM provenance

Status: implementation evidence supplement, updated 1 January 2027.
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

The earlier reference to a separate thirteen-document Dashboard/CRM source set was a mistaken interpretation of the handoff. The authoritative original handoff contains 13 files in total: DOC-001–DOC-005 (five governing documents), SRC-001–SRC-005 (five historical source files), the final QA report, the package manifest and the integrity/SHA-256 record. All 13 files are present in the repository. There is no additional thirteen-document CRM/Dashboard source upload set to recover. CRM architecture and conversion requirements must be reconciled against the actual governing documents and approved page packages, not a phantom source dependency.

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
3. Reconcile CRM architecture, canonical lead conversion and reporting requirements against DOC-001–DOC-005 and approved page-package sources; do not create a separate thirteen-document CRM inventory.
4. Map each source-authorised event, identifier, record type, status, permission and reporting definition to implementation and tests.
5. Verify the resulting changes through build, typecheck, database replay and journey-specific regression tests.

External owner/legal review is not an implementation gate under the owner's existing instruction. Missing documentary authority, however, is not permission to invent implementation rules. Production deployment and external provider verification remain separate operational tasks.


## Session 1 — public-copy and source-package integrity closure (1 January 2027)

This section supersedes the stale "Outstanding independent comparison" statements above where they conflict with the results below. Historical findings remain as history, not current status.

### Buyer v1.0 — no package correction required

- Recovered and directly inspected `Classy_Homes_Buyer_Page_Source_Document_Package_v1.0_APPROVED_LOCKED.docx` and its `Classy_Homes_Buyer_Package_v1.0_Final_Approval_Audit.docx`.
- The package SHA-256 is `54cccb317a888d40416466c763985f135409c9ec90132887bd16303045891bf6`, exactly matching the final approval audit.
- The 26 December final audit records PASS for all nine included source documents, including the operative PAGE v0.2, COPY v1.1, UX v1.1, CONV v1.1 and TRACK v1.1 controlled revisions, plus EMAIL-BUYER-001, CH-OPS-001 and BUYER-COPY-CHANGE-001 v0.2. It records that all nine sources are included in full and recovered reviewed drafts are retained as historical evidence.
- The earlier 263/342 ordered comparison used the older standalone RESEARCH v0.3 file against the later v1.0 consolidated package. Similar comparisons against older PAGE/UX/CONV/TRACK versions likewise compare stale source revisions with later controlled revisions inside v1.0. They do not establish a current package defect. The final v1.0 approval audit and matching package fingerprint are the controlling evidence.
- Disposition: Buyer v1.0 remains approved/locked. No new Buyer package, duplicate annex or public-copy implementation change is warranted by the stale comparisons.

### Homepage v1.7 and About v2.0 — internal control verified; independent comparator unavailable

- Homepage v1.7's internal register identifies seven current approved sources: PAGE-HOME-001 v1.1, COPY-HOME-001 v1.2, UX-HOME-001 v1.0, CONV-HOME-001 v1.0, TRACK-HOME-001 v1.1, SEO-HOME-001 v1.1 and QA-HOME-001 v1.1.
- About v2.0's internal register identifies seven current approved source specifications and explicitly retains QA v1.0 as a superseded historical baseline while identifying QA v1.1 as current.
- A complete recursive Library inventory found no separate standalone Homepage or About source-document files. The earlier About source compilation is a prior compilation, not an independent current approved source set.
- Disposition: package control/version status is internally consistent; no public-copy correction is evidenced. Exact standalone-to-package equivalence cannot be certified without the current standalone files. No source documents or copy have been invented to fill that gap.

### Contact v1.1 — source-control correction prepared as v1.2

- The original v1.1 package had stale opening metadata (still labelled v1.0 final review and QA v0.2 submitted for approval) and omitted the nine-block QA v0.2 standalone approval/control record. The earlier audit also identified missing source title/version-cover blocks for PAGE, COPY and UX.
- Created `Classy_Homes_Contact_Page_Source_Document_Package_v1.2_INTEGRITY_CORRECTION.docx`. It corrects current package/QA status and appends all eight approved standalone documents in full, in source-register order. It does not alter substantive page copy or requirements. The original v1.1 file remains unchanged as the historical artifact.
- Exact ordered source-block verification in v1.2: PAGE 176/176; COPY 123/123; UX 184/184; CONV 236/236; COPY-002 188/188; TRACK 216/216; SEO 163/163; QA 305/305.
- v1.2 artifact SHA-256: `67aa6499767ba49b054f8e1a5003f54bc6cc2bd2c3c569f66c9936c59fb95e05`. It is prepared in the working file tree; it has not been committed to GitHub or deployed.

### Services and Seller — correction artifacts verified

- Services v1.2 retains the complete v1.0 cumulative package in order (1,526/1,526 blocks) and restores the complete approved CONV-SERVICES-001 v0.2 standalone source (222/222 blocks). The separate historical v1.0 package and intermediate v1.1 correction artifact remain unchanged.
- Seller v1.1 retains the complete v1.0 cumulative package in order (710/710 blocks) and reproduces PAGE-SELLER-001 v1.0 (176/176), RESEARCH-SELLER-001 v1.0 (443/443) and QA-SELLER-001 v1.0 (53/53) in order. The original v1.0 package remains unchanged.
- These are documentary integrity corrections, not new copy approvals. No additional Services or Seller public-copy rewrite is required by this pass.

### Implementation disposition

No new public-facing wording change was justified by this reconciliation. Existing implementation corrections already recorded in the branch remain the operative code; no copy/content module was modified in this session. The only new correction artifact is Contact package v1.2, which addresses source-control completeness rather than public copy. Home/About independent-source comparison remains an evidence limitation, not permission to fabricate source documents or rewrite approved copy.


## Pass 4 provenance correction — 1 January 2027

The earlier references in this record to an unlocated, separate set of thirteen Dashboard/CRM source documents are superseded. The original 13-file handoff is DOC-001–DOC-005, SRC-001–SRC-005, the final QA report, the package manifest and the integrity/SHA-256 record. All 13 handoff files are present in the repository. There is no additional thirteen-document CRM/Dashboard source upload set. The five SRC files remain five historical source files and are not the whole handoff.

This correction removes the phantom source-recovery dependency; it does not close the genuine CRM conversion gap. Current intake functions and outboxes persist assessment/submission records but are not yet proven to create canonical CRM leads for Buyer, Seller and Contact. The actual requirements must be reconciled from DOC-001–DOC-005 and the approved Buyer, Seller and Contact packages. The implementation must preserve distinct assessment records while adding source-authorised, atomic, idempotent lead linkage and approved source/status mappings. Do not claim canonical lead conversion from a receipt, notification or assessment row alone.

The owner-directed CPD-013/014 leasing requirements are implementation authority. The GDE now has a distinct leasing situation, and the five-stage inspection form conditionally presents leasing requirements instead of purchase funding, price and buyer-role questions. Leasing requirements are stored in the existing JSON answer payload; no new table or column is required for this additional JSON key. The server validates leasing intent separately from purchase intent.
