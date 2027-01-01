import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';

test('De Rawlings leasing CTAs open the property page directly and retain its dedicated tour media', () => {
  const services=readFileSync('src/pages/ServicesPage.tsx','utf8');
  const property=readFileSync('src/pages/PropertyPage.tsx','utf8');
  const tracking=readFileSync('src/lib/tracking.ts','utf8');
  const gde=readFileSync('src/pages/GdePage.tsx','utf8');
  assert.ok(services.includes('to="/gde/de-rawlings"'));
  assert.ok(!services.includes('/gde/de-rawlings#de-rawlings-leasing'));
  assert.ok(property.includes('id="de-rawlings-leasing"'));
  assert.ok(property.includes("whatsappHrefFor('Discuss Leasing De Rawlings')"));
  assert.ok(property.includes("trackContactHandoff('whatsapp', 'property_letting', 'de_rawlings_leasing')"));
  assert.ok(property.includes("situationId: 'property_letting', journeyType: 'de_rawlings_leasing'"));
  assert.ok(tracking.includes("'de_rawlings_leasing'"));
  assert.ok(property.includes('View the property tour'));
  assert.ok(property.includes('href="#property-tour"'));
  assert.ok(property.includes('id="property-tour"'));
  assert.ok(property.includes('/Property%20tour%20video.mp4'));
  assert.ok(property.includes('/property%20tour%20video%20thumbnail%20.png'));
  assert.ok(gde.includes('/property%20tour%20video%20thumbnail%20.png'));
  assert.ok(!services.includes('/contact/assessment?service=property_letting&property=de_rawlings&origin=services'));
});
