# CH-TRACKER-007 — Change Log

Chronological record of material changes made during the authorised
implementation. Governing documents are never edited; all changes are to
project files, database or deployments. Newest last.

## Continuation-of-authorised-implementation session

1. **Edge function fix — submit-lead.** p_interests now passes a real string
   array; duplicate protection added through lead_submission_claims atomic
   claims (upsert ignoreDuplicates; stale-claim release; claim bound to the
   captured lead; generic `detail` on error responses). Deployed live.
2. **Edge function fix — track-event.** Consent denial value corrected to
   'denied' (DB CHECK allows unknown/granted/denied); `detail` added to all
   four error responses. Deployed live.
3. **Migration 0009 — lead_submission_claims.** Dedupe claim table, RLS
   enabled, service_role grants only.
4. **Migration 0010 — backfill_lead_trigger_split.** The earlier ad-hoc
   trigger fix captured as replayable SQL: enforce_lead_transition recreated
   without the INSERT-branch history write; new log_lead_creation AFTER
   INSERT trigger writes creation history.
5. **Migration 0011 — phase11_workspace_backend.** follow_up_tasks table with
   RLS; submit_inspection_report and amend_inspection_report SECURITY DEFINER
   functions (capability-checked server-side).
6. **Test-data cleanup.** All smoke-test rows removed (leads, contacts,
   notifications, claims, visitor records); real data (6 units, 1
   development) untouched and verified.
7. **Phase 11 workspaces built.** AdminControlCenter rewritten with real
   panels (overview/leads/contacts/inspections/users/health), capability
   gating, legal-transition-only status controls; ManagerWorkspace rewritten
   with the five verbatim quick actions and no admin modules.
8. **Phase 12 SEO foundation built.** src/lib/seo.ts (usePageMeta, canonical,
   OG tags, JSON-LD organisation schema); public/robots.txt disallow-all;
   public/sitemap.xml prepared; usePageMeta applied to GdePage, PropertyPage,
   ThankYouPage, AdminAuthPage, AdminControlCenter, ManagerWorkspace; index.html
   carries sitewide noindex.
9. **New shared libraries.** capabilities.ts, leadStatus.ts, quickActions.ts,
   crm.ts, inspectionReports.ts, seo.ts.
10. **New admin components.** LeadStatusControl, StaffForms
    (ManualRegistrationForm, InteractionForm), InspectionReportForm.
11. **Tracker files created** (this directory): CH-TRACKER-001 through
    CH-TRACKER-008.
12. **Typecheck and production build verified** after each work block; current
    bundle 417.80 kB (gzip 119.84 kB).

## Awaiting user decision (not changed)

- Legacy 12 schema_migrations history rows: left untouched (Q-01).
- Seven global Admin quick-create actions: not built, undefined in archive
  (Q-02).
