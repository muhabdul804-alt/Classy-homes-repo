import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const base = 'http://127.0.0.1:4173';
try {
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: 'Your privacy choices' }).waitFor();
  await page.getByRole('link', { name: 'Privacy Policy' }).first().click();
  await page.getByRole('heading', { name: 'Privacy Policy' }).waitFor();
  assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'index, follow');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: 'Privacy Policy' }).waitFor();
  await page.goto(base + '/terms-of-use', { waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: 'Terms of Use' }).waitFor();
  assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'index, follow');

  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Accept optional' }).click();
  let saved = await page.evaluate(() => JSON.parse(localStorage.getItem('ch_consent') || '{}'));
  assert.equal(saved.analytics, true);
  assert.equal(saved.marketing, true);
  assert.equal(saved.version, 'CH-PRIVACY-2027-01-v1.0');
  assert.ok(saved.decidedAt);

  await page.evaluate(() => {
    localStorage.setItem('ch_visitor_key', 'test-visitor');
    localStorage.setItem('ch_first_touch', '{"utm_source":"qa"}');
    localStorage.setItem('ch_last_touch', '{"utm_source":"qa"}');
    sessionStorage.setItem('ch_buyer_acquisition_v1', '{"source":"qa"}');
    sessionStorage.setItem('ch_journey_key', 'test-journey');
    sessionStorage.setItem('ch_session_key', 'test-session');
    sessionStorage.setItem('ch_seller_acquisition', '{"source":"qa"}');
  });
  await page.getByRole('button', { name: 'Cookie settings' }).click();
  await page.getByRole('button', { name: 'Reject optional' }).click();
  saved = await page.evaluate(() => JSON.parse(localStorage.getItem('ch_consent') || '{}'));
  assert.equal(saved.analytics, false);
  assert.equal(saved.marketing, false);
  const remaining = await page.evaluate(() => ({
    visitor: localStorage.getItem('ch_visitor_key'),
    first: localStorage.getItem('ch_first_touch'),
    last: localStorage.getItem('ch_last_touch'),
    buyer: localStorage.getItem('ch_buyer_acquisition_v1'),
    journey: sessionStorage.getItem('ch_journey_key'),
    session: sessionStorage.getItem('ch_session_key'),
    seller: sessionStorage.getItem('ch_seller_acquisition'),
  }));
  assert.deepEqual(remaining, { visitor:null, first:null, last:null, buyer:null, journey:null, session:null, seller:null });
  console.log('Privacy routes, versioned consent preferences, preference reopening and analytics withdrawal: PASS');
} finally {
  await browser.close();
}
