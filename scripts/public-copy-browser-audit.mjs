import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
const axeSource=require.resolve('axe-core/axe.min.js');
import vm from 'node:vm';
import ts from 'typescript';

const base = 'http://127.0.0.1:4173';
const out = 'artifacts/public-copy-audit';
await mkdir(out, { recursive: true });
function load(path, names) {
  const js = ts.transpileModule(readFileSync(path, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const exports = {};
  vm.runInNewContext(js, { exports, require() { throw Error('Unexpected import'); } });
  return names.map(name => exports[name]);
}
const [about] = load('src/content/about.ts', ['ABOUT']);
const [gdeIntro, gdeCards] = load('src/content/gde.ts', ['GDE_INTRO','GDE_CARDS']);
const [thank] = load('src/content/thank-you.ts', ['THANK_YOU']);
const [modalIntro,inspectionStage1,inspectionStage2,inspectionStage3,inspectionStage4,inspectionStage5] = load('src/content/inspection-form.ts', ['MODAL_INTRO','STAGE_1','STAGE_2','STAGE_3','STAGE_4','STAGE_5']);
const propertyNames = ['HERO','OVERVIEW','FEATURES','LOCATION','CONFIGURATIONS','AVAILABILITY','PRICING','MAINTENANCE','INVESTMENT','BUYER_IDENTITY','WHY_CLASSY_HOMES','INSPECTION_SECTION','REFERRAL','FAQ_SECTION','FINAL_CONVERSION'];
const property = load('src/content/property.ts', propertyNames);
const routes = [
  ['home','/','Make Better Property Decisions. Enjoy a Better Property Experience.'],
  ['about','/about',about.sections[0][0]],
  ['services','/services','Looking for the right property solution?'],
  ['buyer','/services/buyer-page','A BETTER WAY TO BUY PROPERTY'],
  ['seller','/services/seller-page','Selling property? Make the decision with more clarity, less uncertainty and the right support.'],
  ['contact','/contact','Tell Us What You Need.'],
  ['contact-assessment','/contact/assessment',null],
  ['gde','/gde',gdeIntro.headline],
  ['property','/gde/de-rawlings',property[0].heading],
  ['inspection-confirmation','/thank-you',thank.heading],
  ['buyer-confirmation','/services/buyer-page/thank-you','Confirmation unavailable'],
  ['contact-confirmation','/contact/assessment/thank-you','Confirmation unavailable'],
  ['privacy','/privacy-policy',null],
  ['terms','/terms-of-use',null],
];
const allowed = new Set(routes.map(x=>x[1]).concat(['/admin','/admin/control-center','/admin/manager']));
const norm = s => s.replace(/\s+/g,' ').trim();
async function exact(locator,text){ const match=locator.getByText(text,{exact:true}).first(); await match.waitFor({state:'visible',timeout:10000}); assert.ok(await match.count()>0,'Missing exact rendered copy: '+text); }
async function expandDetails(main){
  for(const d of await main.locator('details').all()){
    if(!await d.isVisible()) continue;
    const summary=d.locator('summary');
    if(!await d.evaluate(e=>e.open)) await summary.click();
    assert.equal(await d.evaluate(e=>e.open),true);
    assert.ok((await d.innerText()).trim().length>0);
  }
}
async function collectExpanded(main){
  let corpus=await main.innerText();
  // Exercise every initially visible accordion and then any newly exposed nested controls.
  for(let round=0;round<3;round++){
    const buttons=await main.locator('button[aria-expanded]').all();
    for(const b of buttons){
      if(!await b.isVisible()) continue;
      if(await b.getAttribute('aria-expanded')==='false') await b.click();
      corpus+='\n'+await main.innerText();
    }
  }
  return corpus;
}
const browser=await chromium.launch();
const report=[];
try{
 for(const viewport of [{width:390,height:844},{width:1280,height:800}]){
  const page=await browser.newPage({viewport});
  const errors=[];const externalFailures=[];const externalConsoleWarnings=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'){if(m.text().includes('Failed to load resource: net::ERR_NAME_NOT_RESOLVED')||m.text().includes('Permissions policy violation: unload is not allowed in this document.'))externalConsoleWarnings.push(m.text());else errors.push('console: '+m.text())}});page.on('response',response=>{if(response.status()>=500)errors.push('HTTP '+response.status()+': '+response.url())});page.on('requestfailed',req=>{const reason=req.failure()?.errorText||'request failed';if(new URL(req.url()).origin===base){// Chromium reports requests cancelled by an in-page route transition as ERR_ABORTED.
      // Treat cancellation as navigation noise; the current route's images/media are independently
      // verified below through decode() and explicit HTTP HEAD checks.
      if(!reason.includes('ERR_ABORTED'))errors.push('request failed: '+req.url()+' — '+reason);}else externalFailures.push(req.url()+' — '+reason)});
  for(const [name,path,h1] of routes){
    await page.goto(base+path,{waitUntil:'domcontentloaded'});
    const main=page.locator('main');
    await main.waitFor({state:'visible',timeout:15000});
    const responsive=await page.evaluate(()=>({width:document.documentElement.scrollWidth,viewport:window.innerWidth}));
    assert.ok(responsive.width<=responsive.viewport+1,name+' horizontal overflow at '+viewport.width+'px');
    const paddedSections=await main.locator('section.section-pad').evaluateAll(es=>es.map(e=>({id:e.id||'(unnamed)',top:parseFloat(getComputedStyle(e).paddingTop),bottom:parseFloat(getComputedStyle(e).paddingBottom)})));
    for(const item of paddedSections)assert.ok(item.top>=16&&item.bottom>=16,name+' section spacing is too compressed: '+item.id);
    const consent=page.getByRole('button',{name:'Accept optional'});
    if(await consent.isVisible().catch(()=>false)) await consent.click();
    const h1Count=await main.locator('h1').count();
    assert.equal(h1Count,name==='services'?12:1,name+(name==='services'?' must retain the page H1 plus eleven approved service H1 headlines':' must have exactly one h1'));
    if(h1) assert.equal(norm(await main.locator('h1').first().innerText()),norm(h1),name+' primary h1');
    if(name==='services') assert.equal(await main.locator('article > h1').count(),11,'Services must render all eleven individual service headlines as H1');
    const ids=await main.locator('[id]').evaluateAll(es=>es.map(e=>e.id));
    assert.equal(new Set(ids).size,ids.length,name+' duplicate IDs');
    const links=await main.locator('a[href]').evaluateAll(es=>es.map(e=>({href:e.getAttribute('href'),text:e.textContent.trim()})));
    for(const {href,text} of links){
      assert.ok(text || href.startsWith('#'),name+' empty link '+href);
      if(href.startsWith('/')&&!href.startsWith('//')){
        const u=new URL(href,base);
        assert.ok(allowed.has(u.pathname),name+' unresolved internal route '+href);
        assert.notEqual(u.pathname,'/properties');
      }
    }
    await expandDetails(main);
    let corpus=await collectExpanded(main);
    if(name==='home'){
      const heroGhost=await main.locator('#home_hero .btn-ghost').evaluateAll(es=>es.map(e=>({color:getComputedStyle(e).color,background:getComputedStyle(e).backgroundColor,border:getComputedStyle(e).borderColor,text:e.textContent.trim()})));
      assert.equal(heroGhost.length,2,'Homepage hero must show both secondary actions');
      for(const item of heroGhost){assert.equal(item.color,'rgb(255, 255, 255)','Homepage hero secondary action text must be white');assert.equal(item.background,'rgba(0, 0, 0, 0)','Homepage hero secondary actions must be transparent rather than blank white boxes');assert.ok(item.text.length>0,'Homepage hero action must have visible text');}
      const primary=await main.locator('#home_hero .btn-primary').first().evaluate(e=>({color:getComputedStyle(e).color,background:getComputedStyle(e).backgroundColor,text:e.textContent.trim()}));
      assert.equal(primary.background,'rgb(196, 30, 36)','Homepage hero primary action must use the red brand fill');
      assert.ok(primary.text.length>0);
    }
    if(name==='buyer'||name==='seller'){
      const links=main.locator('a[href]:not([class*="btn-"])');
      const count=await links.count();
      assert.ok(count>0,name+' must have identifiable inline text links');
      for(const link of await links.all()){
        const style=await link.evaluate(e=>({decoration:getComputedStyle(e).textDecorationLine,color:getComputedStyle(e).color,weight:Number(getComputedStyle(e).fontWeight),text:e.textContent.trim()}));
        assert.ok(style.decoration.includes('underline'),name+' inline link must be visibly underlined: '+style.text);
        assert.ok(style.weight>=600,name+' inline link must have sufficient visual weight: '+style.text);
        assert.ok(style.text.length>0);
      }
    }
    if(name==='home'){
      await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
      if(viewport.width===390){
        await page.getByRole('button',{name:'Open navigation menu'}).click();
        await page.getByRole('link',{name:'About',exact:true}).last().click();
      } else {
        await page.getByRole('link',{name:'About',exact:true}).first().click();
      }
      await page.waitForFunction(()=>location.pathname==='/about'&&window.scrollY===0);
      await page.goto(base+path);await main.waitFor();
      const expected=['home_hero','home_journeys','home_properties','home_why','home_suitability','home_process','home_reviews','home_founder','home_location','home_faq','home_final'];
      const actual=await main.locator('section[id]').evaluateAll(es=>es.map(e=>e.id));
      assert.deepEqual(actual,expected);
      for(const q of ['Who is Classy Homes suitable for?','Can I get help if I have more than one property need?','Does Classy Homes guarantee the outcome of a property decision?']) assert.equal(await main.getByRole('button',{name:q,exact:true}).count(),1);
    }
    if(name==='about'){
      const sections=main.locator('section[id]');
      assert.equal(await sections.count(),6);
      for(let i=0;i<about.sections.length;i++){
        const section=sections.nth(i);
        assert.equal(norm(await section.locator(i?'h2':'h1').first().innerText()),norm(about.sections[i][0]));
        for(const p of about.sections[i].slice(1)) await exact(section,p);
      }
    }
    if(name==='gde'){
      const buttons=main.locator('section[aria-label="Property situations"] button[aria-controls]');
      assert.equal(await buttons.count(),gdeCards.length);
      for(let i=0;i<gdeCards.length;i++){
        const b=buttons.nth(i);assert.equal(norm(await b.innerText()).replace(/[+−]$/,'').trim(),norm(gdeCards[i].title));
        await b.click();
        const panel=page.locator('#gde-panel-'+gdeCards[i].copyId);
        for(const p of gdeCards[i].narrative) await exact(panel,p);
        assert.equal(norm(await panel.locator('button').innerText()),norm(gdeCards[i].cta));
      }
      await buttons.first().click();
      await page.getByRole('button',{name:gdeCards[0].cta}).click();
      assert.equal(new URL(page.url()).pathname,'/gde/de-rawlings');
      await page.goto(base+path);await main.waitFor();
      const skip=main.locator('button').last();await skip.click();
      assert.equal(new URL(page.url()).pathname,'/gde/de-rawlings');
      await page.goto(base+path);await main.waitFor();
    }
    if(name==='property'){
      const galleryGrid=main.locator('#overview-gallery .grid').first();
      const galleryCards=await galleryGrid.locator('figure').count();
      const expectedCards=viewport.width<640?2:4;
      assert.equal(galleryCards,expectedCards,viewport.width<640?'Mobile property gallery should show two items per slide':'Desktop property gallery should show four items per slide');
      const columns=await galleryGrid.evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').filter(Boolean).length);
      const expectedColumns=viewport.width<640?1:2;
      assert.equal(columns,expectedColumns,viewport.width<640?'Mobile property gallery should use one column (two rows)':'Desktop property gallery should use two columns');
      const headings=await main.locator('h1,h2').allTextContents();
      let last=-1;
      for(const item of property){const idx=headings.findIndex((h,i)=>i>last&&norm(h)===norm(item.heading));assert.ok(idx>last,'Missing/out-of-order property heading: '+item.heading);last=idx;}
      for(const p of property[0].body) await exact(main,p);
      const cta=page.getByRole('button',{name:property[0].primaryCta}).first();await cta.click();
      const dialog=page.getByRole('dialog');await dialog.waitFor();
      await exact(dialog,'Arrange a Visit to De Rawlings');
      await dialog.getByRole('button',{name:modalIntro.button}).click();
      await exact(dialog,inspectionStage1.heading);
      assert.equal(await dialog.getByRole('button',{name:'Continue'}).count(),1);
      await dialog.getByLabel(inspectionStage1.fields.fullName.label).fill('Audit Visitor');
      await dialog.getByLabel(inspectionStage1.fields.phone.label).fill('+2348036005330');
      await dialog.getByRole('radio',{name:inspectionStage1.fields.preferredContactMethod.options[0]}).check();
      await dialog.getByRole('button',{name:'Continue'}).click();
      await exact(dialog,inspectionStage2.heading);await exact(dialog,inspectionStage2.supportingText);
      await dialog.getByRole('radio',{name:inspectionStage2.options[0]}).check();await dialog.getByRole('button',{name:'Continue'}).click();
      await exact(dialog,inspectionStage3.heading);await exact(dialog,inspectionStage3.supportingText);
      await dialog.getByRole('radio',{name:inspectionStage3.options[0]}).check();await dialog.getByRole('button',{name:'Continue'}).click();
      await exact(dialog,inspectionStage4.heading);await exact(dialog,inspectionStage4.supportingText);
      for(const q of inspectionStage4.questions) await dialog.getByRole('radio',{name:q.options[0]}).check();
      await dialog.getByRole('button',{name:'Continue'}).click();await exact(dialog,inspectionStage5.heading);
      for(const field of Object.values(inspectionStage5.fields)) await exact(dialog,field.label);
      assert.equal(await dialog.getByRole('button',{name:'Edit'}).count(),4);
      await dialog.getByRole('button',{name:'Edit'}).first().click();await exact(dialog,inspectionStage1.heading);
      assert.equal(await dialog.getByLabel(inspectionStage1.fields.fullName.label).inputValue(),'Audit Visitor');
      await page.keyboard.press('Escape');
    }
    if(name==='buyer'){
      assert.equal(await page.getByRole('dialog').count(),0,'Buyer assessment must not be inline');
      const buyerOpener=page.getByRole('button',{name:'Start Your Buyer Assessment',exact:true}).first();
      await buyerOpener.click();
      const buyerDialog=page.getByRole('dialog',{name:'Buyer Assessment'});
      await buyerDialog.waitFor();
      assert.equal(await buyerDialog.getAttribute('aria-modal'),'true');
      const buyerFocusables=buyerDialog.locator('button:not([disabled]),select:not([disabled]),input:not([disabled]),textarea:not([disabled]),a[href]');
      const buyerFocusCount=await buyerFocusables.count();assert.ok(buyerFocusCount>1);
      assert.equal(await buyerDialog.locator('[data-dialog-initial-focus]').evaluate(e=>e===document.activeElement),true,'Buyer dialog should initially focus its heading');
      await page.keyboard.press('Shift+Tab');
      assert.equal(await page.evaluate(()=>document.activeElement?.textContent?.trim()),'Continue','Buyer Shift+Tab from initial focus must wrap to the last control');
      await page.keyboard.press('Tab');assert.equal(await buyerFocusables.first().evaluate(e=>e===document.activeElement),true,'Buyer Tab must wrap to the first control');
      await buyerDialog.getByRole('button',{name:'Continue'}).click();
      await buyerDialog.getByRole('alert').waitFor();
      assert.match(await buyerDialog.getByRole('alert').innerText(),/Please correct the following/,'Buyer required-field validation must be visible');
      await page.keyboard.press('Escape');
      await buyerDialog.waitFor({state:'detached'});
      await page.waitForFunction(()=>document.activeElement?.textContent?.trim()==='Start Your Buyer Assessment');
      assert.equal(await buyerOpener.evaluate(e=>e===document.activeElement),true,'Buyer focus must return to the opener');
    }
    if(name==='seller'){
      assert.equal(await page.getByRole('dialog').count(),0,'Seller assessment must not be inline');
      const sellerOpener=page.getByRole('button',{name:'Start Your Seller Assessment',exact:true}).first();
      await sellerOpener.click();
      const sellerDialog=page.getByRole('dialog',{name:'Seller Assessment'});
      await sellerDialog.waitFor();
      assert.equal(await sellerDialog.getAttribute('aria-modal'),'true');
      const sellerFocusables=sellerDialog.locator('button:not([disabled]),select:not([disabled]),input:not([disabled]),textarea:not([disabled]),a[href]');
      const sellerFocusCount=await sellerFocusables.count();assert.ok(sellerFocusCount>1);
      await sellerFocusables.first().focus();await page.keyboard.press('Shift+Tab');
      assert.equal(await page.evaluate(()=>document.activeElement?.textContent?.trim()),'Continue','Seller Shift+Tab must wrap to the last control');
      await page.keyboard.press('Tab');assert.equal(await sellerFocusables.first().evaluate(e=>e===document.activeElement),true,'Seller Tab must wrap to the first control');
      await sellerDialog.getByRole('button',{name:'Continue'}).click();
      await sellerDialog.getByRole('alert').waitFor();
      await sellerDialog.getByLabel('Your relationship to the property').selectOption('Owner');
      await sellerDialog.getByLabel('Property location (area/city)').fill('Port Harcourt');
      await sellerDialog.getByLabel('Property description or what you know about the property').fill('Four-bedroom residential property');
      await sellerDialog.getByLabel('Current sale stage').selectOption('Planning a sale');
      await sellerDialog.getByRole('button',{name:'Continue'}).click();
      await sellerDialog.getByText('Step 2 of 3').waitFor();
      await sellerDialog.getByRole('button',{name:'Continue'}).click();
      await sellerDialog.getByText('Step 3 of 3').waitFor();
      await sellerDialog.getByRole('button',{name:'Review assessment'}).click();
      await sellerDialog.getByRole('alert').waitFor();
      await sellerDialog.getByLabel('Full name').fill('QA Seller');
      await sellerDialog.locator('input[type="email"]').first().fill('seller@example.com');
      await sellerDialog.getByLabel('Preferred channel').selectOption('Email');
      await sellerDialog.getByRole('button',{name:'Review assessment'}).click();
      await sellerDialog.getByText('QA Seller').waitFor();
      await page.keyboard.press('Escape');
      await sellerDialog.waitFor({state:'detached'});
      await page.waitForFunction(()=>document.activeElement?.textContent?.trim()==='Start Your Seller Assessment');
      assert.equal(await sellerOpener.evaluate(e=>e===document.activeElement),true,'Seller focus must return to the opener');
    }
    if(name==='inspection-confirmation'){
      for(const p of thank.intro) await exact(main,p);
      for(const p of thank.nextSteps.paragraphs) await exact(main,p);
      await exact(main,thank.preferences.note);
      assert.equal(await main.getByText('Request Reference:',{exact:true}).count(),0);
      await page.evaluate(()=>sessionStorage.setItem('ch_last_submission',JSON.stringify({reference:'AUDIT-123',preferred_date:'2030-01-02',preferred_time:'10:00',attendee_count:2})));
      await page.goto(base+'/thank-you?ref=AUDIT-123');await main.waitFor();
      await exact(main,'AUDIT-123');await exact(main,'2030-01-02');await exact(main,'10:00');
      await page.goto(base+'/thank-you?ref=OTHER');await main.waitFor();
      assert.equal(await main.getByText('2030-01-02',{exact:true}).count(),0);
    }
    if(name.endsWith('confirmation')&&name!=='inspection-confirmation') assert.doesNotMatch(await main.innerText(),/successfully submitted|assessment received/i);
    if(name==='seller') assert.doesNotMatch(await main.innerText(),/pending owner review/i);
    if(name==='privacy'||name==='terms'){
      const policyText=await main.innerText();
      if(name==='privacy'){
        assert.match(policyText,/Version CH-PRIVACY-2027-01-v1\.0.*Effective 1 January 2027/s);
        assert.doesNotMatch(policyText,/Working draft|Subject to legal review before publication/i);
      } else {
        assert.doesNotMatch(policyText,/Working draft|Subject to legal review before publication/i);
      }
      await page.waitForFunction(()=>document.querySelector('meta[name="robots"]')?.content==='index, follow');
      const expectedCount=name==='privacy'?13:13;
      assert.equal(await main.locator('section[id]').count(),expectedCount);
    }
    const brokenImages=await main.locator('img').evaluateAll(async es=>{const results=await Promise.all(es.map(e=>{e.loading='eager';return e.decode().then(()=>null).catch(()=>e.currentSrc||e.src)}));return results.filter(Boolean)});
    assert.deepEqual(brokenImages,[],name+' broken images');
    const videoSources=await main.locator('video source[src],video[src]').evaluateAll(es=>es.map(e=>e.getAttribute('src')).filter(Boolean));
    const mediaUrls=await main.locator('*').evaluateAll(es=>{
      const urls=[];
      for(const element of es){
        const parts=getComputedStyle(element).backgroundImage.split('url(').slice(1);
        for(const part of parts)urls.push(part.split(')')[0].replaceAll('"','').replaceAll("'",""));
      }
      return Array.from(new Set(urls));
    });
    const posters=await main.locator('video[poster]').evaluateAll(es=>es.map(e=>e.getAttribute('poster')).filter(Boolean));
    for(const src of [...videoSources,...mediaUrls,...posters]){if(src.startsWith('/')){const response=await page.request.head(base+src);assert.equal(response.status(),200,name+' local media asset '+src);}}
    const inlineLinks=await main.locator('a[href]:not([class*="btn-"]):not(.btn)').evaluateAll(es=>es.map(e=>({text:e.textContent.trim(),decoration:getComputedStyle(e).textDecorationLine,color:getComputedStyle(e).color})));
    for(const link of inlineLinks)assert.ok(link.decoration.includes('underline'),name+' text link is not underlined: '+link.text);
    const text=await main.innerText();
    await writeFile(out+'/'+name+'-'+viewport.width+'.txt',text+'\n\n--- EXPANDED CORPUS ---\n'+corpus);
    await page.screenshot({path:out+'/'+name+'-'+viewport.width+'.png',fullPage:true});
    await page.addScriptTag({path:axeSource});
    const axe=await page.evaluate(async()=>window.axe.run({exclude:['.hero-copy']},{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));
    const heroContrast=await main.locator('.hero-copy').evaluateAll(els=>els.filter(el=>getComputedStyle(el).color==='rgb(255, 255, 255)'&&!el.parentElement.querySelector('.bg-gradient-to-r, [class*="bg-black/"]')).map(el=>el.textContent.trim().slice(0,80)));
    assert.deepEqual(heroContrast,[],name+' white hero copy must have a dark overlay');
    assert.deepEqual(axe.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),[],name+' accessibility violations');
    assert.deepEqual(errors,[],name+' page errors');
    report.push({name,path,viewport:viewport.width,headings:await main.locator('h1,h2').allTextContents(),links:links.length,details:await main.locator('details').count(),externalFailures,externalConsoleWarnings});
  }
  await page.close();
 }
 await writeFile(out+'/report.json',JSON.stringify(report,null,2));
} finally {await browser.close();}
console.log('Rendered public copy audit passed for '+report.length+' route/viewport combinations.');
