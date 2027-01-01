import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const axeSource=require.resolve('axe-core/axe.min.js');
async function audit(page,label){await page.addScriptTag({path:axeSource});const result=await page.evaluate(async()=>window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));await writeFile(`artifacts/contact-browser/axe-${label}.json`,JSON.stringify(result,null,2));assert.deepEqual(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,html:n.html,summary:n.failureSummary}))})),[],`axe violations on ${label}`);}
await mkdir('artifacts/contact-browser',{recursive:true});
const browser=await chromium.launch();
const paths=['property_buying','property_selling','distress_property_buying','distress_property_selling','property_development','smart_homes','facility_management','land_banking','investment_consultancy','property_letting','real_estate_consultancy'];
for(const viewport of [{width:390,height:844},{width:1280,height:800}]){
 const page=await browser.newPage({viewport});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:4173/contact');
 const consent=page.getByRole('button',{name:'Accept optional'});if(await consent.isVisible().catch(()=>false))await consent.click();
 try{await page.locator('h1').waitFor({timeout:10000});}catch(e){console.error('Contact failed to render:',await page.locator('body').innerText(),errors);throw e;}
 await page.getByRole('link',{name:'Start Your Enquiry'}).first().click();
 assert.equal(new URL(page.url()).pathname,'/contact/assessment');
 await page.goto('http://127.0.0.1:4173/contact');
 for(const el of await page.locator('a.btn-primary').all()){const contrast=await el.evaluate(e=>{const rgb=s=>s.match(/\d+/g).slice(0,3).map(Number);const lum=a=>a.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);const s=getComputedStyle(e),a=lum(rgb(s.color)),b=lum(rgb(s.backgroundColor));return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);});assert.ok(contrast>=4.5,`Primary Contact CTA contrast ${contrast}`);}
 await page.screenshot({path:`artifacts/contact-browser/contact-${viewport.width}.png`,fullPage:true});await audit(page,`contact-${viewport.width}`);await page.goto('http://127.0.0.1:4173/contact/assessment');
 await page.getByRole('button',{name:'Continue'}).focus();
 await page.screenshot({path:`artifacts/contact-browser/assessment-${viewport.width}.png`,fullPage:true});
 await page.keyboard.press('Enter');
 assert.match(await page.getByRole('alert').innerText(),/Select a service/);
 assert.equal(await page.getByRole('alert').evaluate(e=>document.activeElement===e),true,'validation error should receive keyboard focus');
 for(const service of paths){
  await page.goto('http://127.0.0.1:4173/contact/assessment?service='+service);
  assert.match(await page.locator('h1').innerText(),/Your situation/);
  for(let step=2;step<=4;step++){
   const fields=page.locator('select,textarea');const count=await fields.count();
   for(const field of await fields.all()){const name=await field.evaluate(e=>e.getAttribute('aria-label')||e.labels?.[0]?.innerText);assert.ok(name?.trim(),'Visible question control needs an accessible label');}
   for(let i=0;i<count;i++){const field=fields.nth(i);if(!await field.isVisible())continue;
    if(await field.evaluate(e=>e.tagName)==='SELECT')await field.selectOption({index:1});
    else if(!await field.getAttribute('aria-label'))await field.fill('Test property context');
   }
   await page.getByRole('button',{name:'Continue'}).click();
  }
  assert.match(await page.locator('h1').innerText(),/Your details and review/);
  assert.equal(await page.locator('h1').evaluate(e=>document.activeElement===e),true,'step heading should receive focus');
  if(service==='real_estate_consultancy'){await page.screenshot({path:`artifacts/contact-browser/review-${viewport.width}.png`,fullPage:true});await audit(page,`review-${viewport.width}`);}
  assert.equal(await page.getByRole('textbox',{name:'Your name'}).count(),1);
  assert.equal(await page.getByRole('textbox',{name:'One usable contact detail'}).count(),1);
  const reviewButtons=page.getByRole('button',{name:/^Edit /});assert.ok(await reviewButtons.count()>0);for(const button of await reviewButtons.all()){assert.ok((await button.getAttribute('aria-label')).length>8);}
  assert.equal(await page.getByRole('button',{name:'Submit enquiry'}).isDisabled(),true);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 }
 await page.goto('http://127.0.0.1:4173/contact/assessment?service=property_buying');
 const propertyType=page.getByLabel(/^What type of property are you looking to buy\?/);
 await propertyType.selectOption('Other');
 await page.getByRole('textbox',{name:/^Please explain:/}).fill('STALE_TEST_VALUE');
 await propertyType.selectOption('House');
 assert.equal(await page.getByRole('textbox',{name:/^Please explain:/}).count(),0);
 await page.goto('http://127.0.0.1:4173/contact/assessment?service=real_estate_consultancy');
 await page.getByLabel(/^What property-related decision or question would you like guidance on\?/).selectOption({label:'Buying/selling decision'});
 const connection=page.getByLabel(/^Is this connected to a particular property or location\?/);
 await connection.selectOption({label:'Yes'});
 assert.equal(await connection.inputValue(),'Yes','consultancy selection did not persist');
 assert.equal(await page.getByLabel(/^What property-related decision or question/).inputValue(),'Buying/selling decision');
 await page.getByRole('button',{name:'Continue'}).click();
 assert.match(await page.locator('h1').innerText(),/What are you trying to achieve/);
 const conditional=page.locator('[data-question="If yes, what is the property type and location?"] textarea');
 try{await conditional.waitFor({state:'visible',timeout:5000});}catch(e){console.error('Conditional state:',await page.locator('main').innerText(),await page.locator('select').evaluateAll(es=>es.map(e=>({value:e.value,html:e.outerHTML.slice(0,350)}))),await page.locator('[data-question]').evaluateAll(es=>es.map(e=>e.getAttribute('data-question'))),errors);throw e;}
 await page.getByRole('button',{name:'Back'}).click();
 assert.match(await page.locator('h1').innerText(),/Your situation/);
 await page.getByLabel(/^Is this connected to a particular property or location\?/).selectOption('No');
 await page.getByRole('button',{name:'Continue'}).click();
 assert.match(await page.locator('h1').innerText(),/What are you trying to achieve/);
 await conditional.waitFor({state:'detached',timeout:5000});
 await page.goto('http://127.0.0.1:4173/contact/assessment/thank-you');
 assert.doesNotMatch(await page.locator('main').innerText(),/successfully submitted/i);
 assert.deepEqual(errors,[]);await page.close();
}
await browser.close();console.log('Contact browser regression passed.');
