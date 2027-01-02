import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch();
const page=await browser.newPage();
let calls=[],attempt=0;
await page.route('https://challenges.cloudflare.com/turnstile/**',route=>route.fulfill({contentType:'application/javascript',body:`let callback;window.turnstile={render:(el,o)=>{callback=o.callback;callback('mock-challenge');return 'mock-widget'},reset:()=>setTimeout(()=>callback('mock-challenge'),0),remove:()=>{}};`}));
await page.route('http://127.0.0.1:4174/mock-contact-intake',async route=>{
 const body=route.request().postDataJSON();calls.push(body);attempt++;
 if(attempt===1)return route.fulfill({status:503,json:{error:'Unavailable'}});
 if(attempt===2)return route.fulfill({status:200,json:{confirmed:false}});
 return route.fulfill({status:200,json:{confirmed:true,receipt:'mock-receipt',created:true}});
});
await page.goto('http://127.0.0.1:4174/contact/assessment?service=property_buying&origin=services&section=property-sales-acquisition&cta=test');
for(let step=2;step<=4;step++){
 for(const field of await page.locator('select,textarea').all()){
  if(!await field.isVisible())continue;
  if(await field.evaluate(e=>e.tagName)==='SELECT')await field.selectOption({index:1});else await field.fill('Synthetic test context');
 }
 await page.getByRole('button',{name:'Continue'}).click();
}
await page.getByRole('textbox',{name:'Your name'}).fill('Synthetic QA');
await page.getByRole('textbox',{name:'One usable contact detail'}).fill('qa@example.invalid');
const submit=page.getByRole('button',{name:'Submit enquiry'});
await submit.click();
await page.getByRole('alert').waitFor();
assert.match(await page.getByRole('alert').innerText(),/could not confirm/i);
assert.equal(new URL(page.url()).pathname,'/contact/assessment');
assert.equal(await page.getByRole('textbox',{name:'Your name'}).inputValue(),'Synthetic QA');
await submit.click();
await page.getByRole('alert').waitFor();
assert.equal(new URL(page.url()).pathname,'/contact/assessment');
await submit.click();
await page.waitForURL('**/contact/assessment/thank-you');
assert.match(await page.locator('main').innerText(),/successfully submitted/i);
assert.equal(calls.length,3);
assert.ok(calls.every(c=>c.requestId===calls[0].requestId),'retry must reuse idempotency key');
assert.ok(calls.every(c=>c.challenge==='mock-challenge'));
assert.equal(calls[0].source.origin_page,'services');
assert.equal(calls[0].source.analytics_consent,false);
assert.deepEqual(calls[0].answers,calls[2].answers);
await page.evaluate(()=>sessionStorage.removeItem('ch_contact_confirmation'));
await page.reload();
assert.match(await page.locator('main').innerText(),/Confirmation unavailable/);

// General unsure journey: one answer, consent withdrawn before submission, no attribution sent.
await page.goto('http://127.0.0.1:4174/contact/assessment');
await page.evaluate(()=>{localStorage.setItem('ch_consent',JSON.stringify({analytics:true}));localStorage.setItem('ch_first_touch',JSON.stringify({utm_source:'synthetic'}));localStorage.setItem('ch_last_touch',JSON.stringify({utm_source:'synthetic'}));});
await page.getByLabel('Tell us what you need').selectOption('unsure');
await page.getByRole('button',{name:'Continue'}).click();
const unsure=page.getByLabel('Tell us what you need');
assert.equal(await unsure.getAttribute('maxlength'),'1000');
await unsure.fill('Synthetic general enquiry');
await page.getByRole('button',{name:'Continue'}).click();
assert.match(await page.locator('h1').innerText(),/Your details and review/);
assert.equal(await page.getByRole('textbox',{name:'Your name'}).getAttribute('maxlength'),'200');
assert.equal(await page.getByRole('textbox',{name:'One usable contact detail'}).getAttribute('maxlength'),'320');
await page.getByRole('textbox',{name:'Your name'}).fill('Synthetic QA');
await page.getByRole('textbox',{name:'One usable contact detail'}).fill('qa@example.invalid');
await page.evaluate(()=>localStorage.setItem('ch_consent',JSON.stringify({analytics:false})));
await page.getByRole('button',{name:'Submit enquiry'}).click();
await page.waitForURL('**/contact/assessment/thank-you');
const general=calls.at(-1);
assert.equal(general.service,'unsure');
assert.deepEqual(general.answers,{unsure:'Synthetic general enquiry'});
assert.equal(general.source.analytics_consent,false);
assert.equal(general.source.attribution,undefined);
assert.equal(general.source.entry_mode,'general');
assert.equal(await page.evaluate(()=>sessionStorage.getItem('ch_contact_confirmation')?.includes('qa@example.invalid')),false,'confirmation storage must not contain contact details');
await browser.close();
console.log('Mocked Contact confirmation/retry regression passed (no real network or submission).');
