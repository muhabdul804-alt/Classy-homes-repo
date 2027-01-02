import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');

test('inspection requests only carry a journey identifier with analytics consent', () => {
  const client = read('../src/lib/leads.ts');
  const endpoint = read('../supabase/functions/submit-lead/index.ts');
  assert.match(client, /getConsent\(\)\.analytics\s+\?\s+\{\s*journey_key:\s*getJourneyKey\(\)\s*\}\s*:\s*\{\}/);
  assert.match(client, /\.\.\.trackingContext/);
  assert.doesNotMatch(client, /getOrCreateVisitorKey|visitor_key/);
  assert.match(endpoint, /body\.journey_key !== undefined && !UUID_V4\.test\(body\.journey_key\)/);
});

test('Contact tracking records assessment submission, not lead creation', () => {
  const migration = read('../supabase/migrations/20261231111000_contact_assessment_event_semantics.sql');
  const testSql = read('../supabase/tests/contact_intake.sql');
  assert.match(migration, /rename to contact_assessment_submission_outbox/);
  assert.match(migration, /set event_name = 'assessment_submitted'/);
  assert.match(migration, /set default 'assessment_submitted'/);
  assert.match(testSql, /event_name='assessment_submitted'/);
});

test('Contact, Buyer and Seller remain separate from inspection CRM leads', () => {
  const contact = read('../supabase/functions/contact-assessment/index.ts');
  const buyer = read('../netlify/functions/buyer-submit.mjs');
  const seller = read('../netlify/functions/seller-submit.mjs');
  const inspection = read('../supabase/functions/submit-lead/index.ts');
  assert.match(contact, /rpc\('submit_contact_assessment'/);
  assert.match(buyer, /rpc\/submit_buyer_assessment/);
  assert.match(seller, /rpc\/submit_seller_assessment/);
  assert.match(inspection, /capture_inspection_atomic/);
  assert.doesNotMatch(contact + buyer + seller, /capture_inspection_atomic|capture_lead/);
});

test('operational reporting uses separate receipt sources and labels event counts', () => {
  const migration = read('../supabase/migrations/20261231112000_submission_reporting_summary.sql');
  const dashboard = read('../src/pages/admin/GrowthIntelligence.tsx');
  assert.match(migration, /has_cap\('attribution\.view'\)/);
  assert.match(migration, /from public\.buyer_assessments/);
  assert.match(migration, /from public\.seller_assessments/);
  assert.match(migration, /from public\.contact_assessment_submissions/);
  assert.match(migration, /where l\.source = 'Website inspection request'/);
  assert.match(migration, /notification_uncertain bigint/);
  assert.match(dashboard, /get_submission_operational_summary/);
  assert.match(dashboard, /not unique visitors, persisted submissions or business conversions/);
  assert.match(dashboard, /not De Rawlings inspection leads/);
});


test('operational reporting distinguishes unavailable states and Buyer uncertainty', () => {
  const migration = read('../supabase/migrations/20261231113000_submission_summary_state_semantics.sql');
  const dashboard = read('../src/pages/admin/GrowthIntelligence.tsx');
  const sql = read('../supabase/tests/submission_operational_summary.sql');
  assert.match(migration, /failure_code is distinct from 'uncertain_delivery'/);
  assert.match(migration, /failure_code = 'uncertain_delivery'/);
  assert.match(migration, /null::bigint/);
  assert.match(dashboard, /N\/A means the source does not support that state/);
  assert.match(dashboard, /Contact failed notifications may be retried/);
  assert.match(sql, /v_suppressed_before \+ 2/);
  assert.match(sql, /notification_uncertain is not null/);
});
