# CH-TRACKER-001 — Fifteen-Phase Implementation Tracker

Live progress record for the DOC-005 fifteen-phase sequence. Status vocabulary
per DOC-005 §7: COMPLETE / IN PROGRESS / NOT STARTED / BLOCKED, with the
phase-exit rule (§7.1) applied. Evidence pointers reference real project files,
database records and test runs from this session — nothing is pre-filled.

**Last updated:** during the continuation-of-implementation session.
**Governing sequence:** DOC-005 §5. **Approval gates:** DOC-005 §7.2.

| Phase | Scope (DOC-005 §5) | Status | Evidence / notes |
|---|---|---|---|
| 1 | Environment and backend foundation | COMPLETE | Supabase project provisioned; env keys present; legacy chain superseded by new migration chain (see CH-TRACKER-004 for the legacy-history question). |
| 2 | Database schema and security | COMPLETE | Migrations 0001–0011 applied through the migration tool: units, development, contacts, leads, enquiries, interactions, inspections, visitors/journeys/events, authorized_accounts, roles/role_capabilities, follow_up_tasks, lead_submission_claims; RLS enabled with per-verb policies; grants scoped per role. |
| 3 | Authentication and two-account permissions | COMPLETE | Supabase email/password sign-in; allowlist-gated via authorized_accounts; admin/manager roles; has_cap SECURITY DEFINER (14 capabilities, 20 role_capabilities); RequireStaff route guard. No self-registration. |
| 4 | Core CRM backend | COMPLETE | contacts/leads/enquiries/interactions with three-way separation, shared identifiers, append-only histories, eight-status transition trigger, lead.close gate on closing/reopening. |
| 5 | Property and inventory backend | COMPLETE | developments + units tables; six units seeded for De Rawlings; unit status governed by inventory governance rules. |
| 6 | Inspection and operational reporting backend | COMPLETE | inspections with seven-stage entry structure, evidence classification (declared_by_visitor), append-only amendments; submit_inspection_report and amend_inspection_report SECURITY DEFINER functions. |
| 7 | Attribution and Growth Intelligence foundation | COMPLETE | visitors / visitor_journeys / analytics_events; consent-aware track-event edge function (denied state honoured); GDE event compatibility. |
| 8 | File storage | COMPLETE (storage disabled by design) | No public bucket created; media uploads intentionally withheld pending authentic logo/property media. Empty-state handled in UI. see CH-TRACKER-008 (remaining website scope). |
| 9 | Email, notifications and System Health | NOT STARTED (externally dependent) | Resend key, sending-domain authentication and verified recipients not supplied. Notifications table and System Health recording exist; email dispatch dormant. Never blocks. |
| 10 | Public website and De Rawlings journey | COMPLETE | /gde and /gde/de-rawlings routes; fourteen-section property page in locked order; five-stage inspection modal; verbatim copy from src/content files; thank-you page with reference handling. |
| 11 | Admin Control Center and Manager workspace | COMPLETE | AdminControlCenter (overview/leads/contacts/inspections/users/health panels; capability-gated) and ManagerWorkspace (overview/contacts/leads/inspections/activity; five quick actions; no admin modules). LeadStatusControl offers only legal transitions. |
| 12 | SEO and publishing foundation | COMPLETE | src/lib/seo.ts usePageMeta applied to GdePage, PropertyPage, ThankYouPage, AdminAuthPage, AdminControlCenter, ManagerWorkspace; canonical links; robots.txt disallow-all; prepared sitemap; JSON-LD organisation schema only (no unverified property facts); index.html noindex. |
| 13 | Integration and end-to-end testing | IN PROGRESS | Public-journey smoke tests executed live; anon-key permission-denial battery passed (T-10); capability denial proven (T-11). Full signed-in two-role matrix blocked on real staff accounts (D-05). Matrix in CH-TRACKER-006. |
| 14 | Security, backup and recovery validation | IN PROGRESS | Hardening migration 0012 (internal function EXECUTE revoked, search_path pinned) and 0013 (roles/role_capabilities blanket grants revoked) applied and verified; anon-key denial battery 11/12 pass then 12/12 after fix; capability denial on submit_inspection_report proven. Backup/PITR claims withheld — provider configuration not yet verified (per Phase 14 rules). |
| 15 | Live review readiness | NOT STARTED | No production deploy (prohibited without authorisation). Review URL to be produced at Phase 15 execution; final DOC-005 §11 report due then. |

## Phase-exit and gate record

- Approval gates reached: none yet required to pause (gates per §7.2 fall at
  Phase 15 / production authorisation).
- Blocked items: Phase 9 email dispatch (external dependency, never blocks).
- Dormant-by-design modules are recorded in the Admin Control Center "Not yet
  operational" panel and in CH-TRACKER-008.
