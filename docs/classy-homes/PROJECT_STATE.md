# Classy Homes — PROJECT_STATE

Supplementary project-control record. This file NEVER replaces or overrides the five governing documents. At every session start (and after any material context compression): read this file, then `DOCUMENT_INDEX.md`, then the relevant governing documents directly from disk. Conversation summaries are never authoritative.

**Last updated:** 2026-12-16 (post re-upload verification cycle)
**Current stage:** Controlled preparation stage — all five workstreams COMPLETE. Awaiting user's review of the consolidated preparation report before any further instruction.

---

## 1. Current project stage

Clean-restart protocol in force. The prior implementation (files under `src/`, `supabase/migrations/`, `supabase/functions/`) is classified **legacy / to be replaced**. It is NOT the foundation for the new build and must not be preserved, adapted, reused or treated as a template. The five approved governing documents are the sole specification for a from-scratch rebuild.

Current authorised activity: documentation preservation, integrity verification, document reconciliation and clean-rebuild preparation — **now complete**. **Implementation remains NOT authorised.**

## 2. Documentation package — PRESERVED & VERIFIED (13 of 13)

All 13 package files are on disk under `docs/classy-homes/` in the planned subdirectories and every SHA-256 matches SHA256SUMS.txt and the handoff manifest exactly. No mismatches; no silent repairs. Full per-file table in `DOCUMENT_INDEX.md` and in the consolidated report of 2026-12-16.

- Governing: DOC-001 v1.2, DOC-002 v1.1, DOC-003 v1.1, DOC-004 v1.4, DOC-005 v1.3 — all "APPROVED — USER APPROVAL RECORDED" (DOC-002/004 with controlled exceptions retained).
- Sources: SRC-001…SRC-005, all fingerprint-verified (on-disk filenames use underscores where upload filenames had spaces; contents identical).
- QA report (PASS WITH CONTROLLED EXCEPTION CE-002), handoff manifest, SHA256SUMS — verified.
- DOC-002 duplicate copies removed on explicit user instruction ("use and save only one version"); single canonical copy kept in `governing/`.
- Authority hierarchy confirmed directly from DOC-005 §2/§2.1: DOC-003 resolves conflicts first; DOC-002 governs wording; DOC-004 governs requirements/acceptance; DOC-001 historical evidence only; DOC-005 governs execution control.

## 3. Reconciliation result (Workstream 4)

No blocking conflicts between documents. Two informational notes, both already resolved within the documents themselves: (1) DOC-005 §16–17 retain stale pre-approval wording, explicitly superseded by its §19 controlled approval record (v1.3 canonical, approval recorded); (2) the manifest lists the original-source ZIP, which is not on disk, but all five member files are preserved and hash-verified individually.

## 4. Legacy implementation (for impact awareness only — not reuse)

React 18.3 + Vite 7 + TypeScript + Tailwind 3.4 app; wrong routes (standalone `/de-rawlings`, no nested `/gde/de-rawlings`); 12 Supabase migrations / 51 tables with RLS; edge functions `submit-lead`, `track-event` (deployed); admin screens; brand tokens and fonts in Tailwind config. **All legacy / to be replaced.** Its eventual removal/replacement is a destructive operation requiring explicit authorisation — identified in the preparation report, not yet performed.

## 5. Outstanding dependencies (external, never blocking)

- WhatsApp number (legacy constant is empty; new build must not publish an unverified destination).
- Resend email key, sending-domain authentication (SPF/DKIM/DMARC), verified recipients.
- Map provider/key and verified property pin (quiet placeholder acceptable until verified).
- Authentic Classy Homes logo and property media (no stock/AI imagery).
- Real Admin/Manager email identities (allowlist empty by design; no invented credentials).
- Verified property facts, pricing/availability, "2 occupied / 4 remaining" claim (held back pending confirmation).
- Approved privacy/legal wording and retention decisions.

## 6. Unresolved decisions awaiting the user

- Review of the consolidated 14-item preparation report (this cycle) and instruction to proceed.
- Authorisation for destructive legacy-removal operations (code, migrations, deployed edge functions) when the rebuild is authorised.
- Granular Admin/Manager permission matrix (CE-003) remains pending; do not invent.
- Any copy items DOC-002 marks pending — publication requires per-item approval (CE-002 Copy Placement Map).

## 7. Next authorised action

Wait for the user's instruction following the consolidated preparation report. If the user authorises the rebuild: execute per DOC-005 §5's fifteen-phase sequence, starting with Phase 1 environment inspection, using the governing documents as sole specification. Complete every phase gate and evidence requirement; stop for approval at every DOC-005 §7.2 approval gate.

## 8. Explicit execution restrictions (in force)

- No application code, database schema, migration, record, edge function, route, page, component, style or copy may be modified, created or deployed yet.
- No deletion, reset or teardown of the existing implementation or database without explicit authorisation.
- Completion of the preparation workstreams does NOT constitute implementation authorisation.
- Conversation summaries are never authoritative; the saved documents are.

## 9. Standing rules (permanent)

- Every user prompt is archived word-for-word as a project file before any building; nothing is built from summaries or memory.
- No suggestions, corrections or recommendations — only feasibility confirmation and literal execution.
- Before building: restate requirements and confirm routes/structure/copy sources against the archive.
- Before reporting complete: verify every public string against archived files with section-by-section source confirmation.
- On conflict with an archived prompt: stop and ask.
- Governing documents are never edited in place; corrections are new versioned files.
