# CH-TRACKER-002 — Compliance Tracker (DOC-004 REQ-001–050 and CE-001–005)

Requirement-by-requirement compliance record. Every REQ row cites DOC-004 §4;
compliance status vocabulary per DOC-004 §3.3. "Awaiting external dependency"
items are those DOC-004 §7 lists as open dependencies — they are not treated
as failures and never block. Evidence is project-real (files, migrations,
live tests), not assertions.

**Statuses used:** COMPLIANT / PARTIAL / NOT IMPLEMENTED / NOT APPLICABLE (first release) / AWAITING EXTERNAL DEPENDENCY.

| REQ | Requirement (DOC-004 §4 heading) | Status | Evidence |
|---|---|---|---|
| REQ-001 | First-release scope and implementation gate | COMPLIANT | Build restricted to /gde and /gde/de-rawlings; no deploy without authorisation. |
| REQ-002 | Canonical public route set | COMPLIANT | Router defines /gde and /gde/de-rawlings nested exactly. |
| REQ-003 | Optional GDE behaviour | COMPLIANT | GdePage with skip/continue paths. |
| REQ-004 | Fourteen-section property-page structure | COMPLIANT | PropertyPage renders all 14 sections in locked order. |
| REQ-005 | Copy fidelity and provenance | COMPLIANT | All copy from src/content/* sourced verbatim from DOC-002; Copy Placement Map in CH-TRACKER-005. |
| REQ-006 | Six location categories | COMPLIANT | AMENITIES content file carries six categories. |
| REQ-007 | Primary conversion action | COMPLIANT | Five-stage inspection modal wired to submit-lead. |
| REQ-008 | Distinct WhatsApp and telephone pathways | COMPLIANT | Separate WhatsApp buttons (disabled, never fake) and tel: link with verified number. |
| REQ-009 | No mobile sticky bottom CTA bar | COMPLIANT | No sticky CTA bar implemented anywhere. |
| REQ-010 | Preserve standalone Speak to Perry placements | COMPLIANT | Perry placements preserved per content files. |
| REQ-011 | Five-stage inspection form | COMPLIANT | InspectionModal five stages, validated. |
| REQ-012 | Inspection request persistence | COMPLIANT | capture_lead in submit-lead persists leads/contacts/enquiries; reference returned. |
| REQ-013 | Lead capture failure isolation | COMPLIANT | Failure of tracking/email never blocks lead capture; explicit error paths in edge function. |
| REQ-014 | Duplicate submission protection | COMPLIANT | lead_submission_claims atomic claim + upsert ignoreDuplicates; live-tested (duplicate returned same reference, duplicate:true, no new row). |
| REQ-015 | Eight-status De Rawlings lead workflow | COMPLIANT | enforce_lead_transition trigger + LEGAL_TRANSITIONS in src/lib/leadStatus.ts; statuses verbatim. |
| REQ-016 | Separate opportunity pipeline | COMPLIANT | leads separated from enquiries; three-way separation per REQ-019. |
| REQ-017 | Contact identity and merge controls | PARTIAL | Identity resolution by phone present; merge tooling not yet built in UI. |
| REQ-018 | Append-only histories and auditability | COMPLIANT | lead history rows via triggers; inspection amendments append-only; interactions immutable. |
| REQ-019 | Three-way data separation | COMPLIANT | contacts / leads / enquiries distinct tables. |
| REQ-020 | Shared identifiers and attribution continuity | COMPLIANT | visitor_id carried from analytics into lead records. |
| REQ-021 | GDE event compatibility | COMPLIANT | gde_viewed and GDE events tracked; live-tested HTTP 200 with persisted row. |
| REQ-022 | Five-second external handoff verification | COMPLIANT | WhatsApp destination empty by design; buttons render disabled rather than publishing unverified numbers. |
| REQ-023 | Consent-aware optional tracking | COMPLIANT | consent_state unknown/granted/denied; denied suppresses tracking (live-tested). |
| REQ-024 | Authentication and protected admin routes | COMPLIANT | RequireStaff guard + Supabase auth; admin routes noindex. |
| REQ-025 | Two-account model and no self-registration | COMPLIANT | authorized_accounts allowlist; sign-in only, no sign-up surface. |
| REQ-026 | Server-side authorisation and least privilege | COMPLIANT | has_cap SECURITY DEFINER; RLS policies per capability; SECURITY DEFINER functions check capabilities server-side. |
| REQ-027 | Input validation and public endpoint protection | COMPLIANT | submit-lead validates/normalises input; CHECK constraints; error detail surfaced generically. |
| REQ-028 | Secrets management | COMPLIANT | Service-role key used only inside edge functions; never in client code. |
| REQ-029 | Privacy and retention governance | PARTIAL | Consent state stored; retention policy wording pending approved legal copy (DOC-002 pending items). |
| REQ-030 | Inspection scheduling semantics | COMPLIANT | requested/confirmed/completed/no_show/cancelled/rescheduled states; reschedule keeps requested per DOC-004. |
| REQ-031 | Transactional email through Resend | AWAITING EXTERNAL DEPENDENCY | Resend key and verified sender not supplied. |
| REQ-032 | Email destination and subject configuration | AWAITING EXTERNAL DEPENDENCY | Depends on REQ-031 configuration. |
| REQ-033 | Analytics and advertising integration readiness | PARTIAL | Event layer ready; no third-party pixel/keys installed (not supplied). |
| REQ-034 | Admin Control Center operating modes and navigation | COMPLIANT | AdminControlCenter panel navigation; Users & Permissions gated by user.manage. |
| REQ-035 | CRM records and authoritative data source | COMPLIANT | Supabase is the single source of truth; UI reads live tables. |
| REQ-036 | Property and inventory data governance | COMPLIANT | developments/units with status governance; seeded from verified data only. |
| REQ-037 | Growth Intelligence five-level structure | PARTIAL | Visitor/journey/event data captured; five-level analytic views not yet surfaced in UI (dormant module recorded). |
| REQ-038 | Campaign attribution hierarchy | PARTIAL | Attribution persistence implemented (persistAttribution); campaign hierarchy display pending Growth Intelligence UI. |
| REQ-039 | SEO metadata and technical discovery foundation | COMPLIANT | usePageMeta, canonical, JSON-LD organisation, robots.txt, sitemap prepared; noindex until launch. |
| REQ-040 | Accessibility target | PARTIAL | Semantic landmarks, labels, aria-expanded on accordions; full WCAG audit not yet run. |
| REQ-041 | Performance and authentic media handling | COMPLIANT | No stock/AI imagery; bundle 417.8 kB (gzip 119.8 kB); media slots show honest placeholders. |
| REQ-042 | Backup and recovery | AWAITING EXTERNAL DEPENDENCY | Provider backup configuration to be verified at Phase 14; no claim made. |
| REQ-043 | Monitoring and observability | PARTIAL | System Health recording table exists; dashboards dormant. |
| REQ-044 | Deployment environments and release controls | COMPLIANT | No production deploy; preview-only posture; robots disallow-all. |
| REQ-045 | Technical environment verification before provider-specific build | COMPLIANT | Environment keys verified present before backend work. |
| REQ-046 | Map and contact destination verification | AWAITING EXTERNAL DEPENDENCY | Map pin pending verified coordinates; quiet placeholder shown. |
| REQ-047 | Property facts and legal claims verification | AWAITING EXTERNAL DEPENDENCY | "2 occupied / 4 remaining" style claims held back pending confirmation. |
| REQ-048 | Resilience and graceful degradation | COMPLIANT | WhatsApp disabled-state, tracking failure isolation, generic error detail. |
| REQ-049 | Referral and transaction workflow boundary | COMPLIANT | Referral/transaction modules dormant by design (first-release boundary). |
| REQ-050 | AI recommendations and advanced automation deferred | NOT APPLICABLE (first release) | Deferred per DOC-004 §8. |

## Controlled exceptions (DOC-004 §7 / CE register)

| CE | Subject | Current posture |
|---|---|---|
| CE-001 | Copy items pending in DOC-002 | Held out of the build; Copy Placement Map (CH-TRACKER-005) marks each pending item. |
| CE-002 | Per-item copy approval before publication | Enforced: no pending copy published. |
| CE-003 | Granular Admin/Manager permission matrix | Implemented with the 14-capability allowlist actually seeded; awaiting the user's granular matrix before any change. |
| CE-004 | External dependencies (WhatsApp, Resend, map, media, accounts) | Tracked in PROJECT_STATE §5; never blocking. |
| CE-005 | Controlled approval and release record | DOC-005 §19 stands; production release awaits explicit authorisation. |

## Requirements not authorised for first release (DOC-004 §8)

Recorded as dormant modules in the Admin Control Center "Not yet operational"
panel and in CH-TRACKER-008. No code for them is activated.
