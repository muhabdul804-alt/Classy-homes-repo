import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';

test('De Rawlings leasing CTAs enter Property Letting qualification with property context', () => {
  const services=readFileSync('src/pages/ServicesPage.tsx','utf8');
  for(const cta of ['explore-de-rawlings-leasing','de-rawlings-leasing']){
    const route='/contact/assessment?service=property_letting&property=de_rawlings&origin=services&section=property-letting&cta='+cta;
    assert.ok(services.includes(route));
  }
  assert.ok(!services.includes('/gde/de-rawlings?origin=services&section=property-letting'));
  const contact=readFileSync('src/pages/ContactAssessmentPage.tsx','utf8');
  assert.ok(contact.includes("params.get('property')==='de_rawlings'&&service==='property_letting'?'de_rawlings'"));
  const endpoint=readFileSync('supabase/functions/contact-assessment/index.ts','utf8');
  assert.ok(endpoint.includes("b.service==='property_letting'&&b.source.property_context==='de_rawlings'?'de_rawlings_leasing'"));
});
