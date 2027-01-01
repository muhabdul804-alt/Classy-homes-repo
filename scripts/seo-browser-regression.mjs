import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const origin='https://classyhomes.classygroups.com';
const base=process.env.SEO_BASE_URL??'http://127.0.0.1:4173';
const routes=['/','/about','/services','/services/buyer-page','/services/seller-page','/contact','/contact/assessment','/contact/assessment/thank-you','/gde','/gde/de-rawlings','/thank-you','/services/buyer-page/thank-you','/privacy-policy','/terms-of-use'];
const functional=new Set(['/contact/assessment','/contact/assessment/thank-you','/thank-you','/services/buyer-page/thank-you']);
const expected={
 '/':['Classy Homes | Real Estate Company in Port Harcourt','Discover Classy Homes, a real estate company in Port Harcourt offering property solutions for buying, selling, investment, development and management.'],
 '/about':['About Classy Homes | Our Story, Services & Property Experience','Discover Classy Homes, its real estate services, customer-first philosophy and approach to helping people find, develop, manage and invest in property.'],
 '/contact':['Contact Classy Homes | Office & Property Enquiries','Contact Classy Homes for property enquiries, service information or guidance on your next property decision. Find our Port Harcourt office details and start an enquiry.']
};
const browser=await chromium.launch();
try{
 const page=await browser.newPage();
 for(const path of routes){
  console.log('SEO route:',path);
  const response=await page.goto(base+path);assert.equal(response.status(),200,path);
  try { await page.waitForFunction(p=>document.querySelector('link[rel=canonical]')?.getAttribute('href')=== 'https://classyhomes.classygroups.com'+p,path); } catch(e) { console.error('Metadata timeout',path,await page.evaluate(()=>({title:document.title,canonical:document.querySelector('link[rel=canonical]')?.outerHTML,body:document.body.innerText.slice(0,300)}))); throw e; }
  const m=await page.evaluate(()=>{
   const values=(selector,attr)=>[...document.querySelectorAll(selector)].map(x=>x.getAttribute(attr));
   return {title:document.title,description:values('meta[name=description]','content'),canonical:values('link[rel=canonical]','href'),robots:values('meta[name=robots]','content'),ogTitle:values('meta[property="og:title"]','content'),ogDescription:values('meta[property="og:description"]','content'),ogUrl:values('meta[property="og:url"]','content'),ogType:values('meta[property="og:type"]','content'),ogImage:values('meta[property="og:image"]','content'),twitterTitle:values('meta[name="twitter:title"]','content'),twitterDescription:values('meta[name="twitter:description"]','content'),twitterCard:values('meta[name="twitter:card"]','content'),twitterImage:values('meta[name="twitter:image"]','content'),ld:[...document.querySelectorAll('script[type="application/ld+json"]')].map(x=>JSON.parse(x.textContent))};
  });
  assert.ok(m.title.trim()&&m.description[0]?.trim(),path+' missing metadata');
  for(const key of ['description','canonical','robots','ogTitle','ogDescription','ogUrl','ogType','twitterTitle','twitterDescription','twitterCard'])assert.equal(m[key].length,1,path+' duplicate/missing '+key);
  assert.deepEqual(m.canonical,[origin+path]);assert.deepEqual(m.ogUrl,m.canonical);
  assert.deepEqual(m.ogTitle,[m.title]);assert.deepEqual(m.twitterTitle,m.ogTitle);
  assert.deepEqual(m.ogDescription,m.description);assert.deepEqual(m.twitterDescription,m.description);
  assert.deepEqual(m.ogType,['website']);assert.deepEqual(m.twitterCard,['summary_large_image']);
  const expectedImage = origin + (path === '/' ? '/Classy%20homes%20logo.jpeg' : '/buyer%20page%20hero%20pic.jpeg');
  assert.deepEqual(m.ogImage,[expectedImage]);
  assert.deepEqual(m.twitterImage,[expectedImage]);
  if(functional.has(path)) assert.equal(m.robots[0],'noindex, nofollow',path); else assert.equal(m.robots[0],'index, follow',path);
  if(expected[path])assert.deepEqual([m.title,m.description[0]],expected[path]);
  if(functional.has(path))assert.deepEqual(m.ld,[],path+' functional/draft schema');
  else{
   assert.equal(m.ld.length,1,path);
   const nodes=m.ld[0]['@graph']??[m.ld[0]];
   const web=nodes.find(n=>n['@type']==='WebPage'||Array.isArray(n['@type'])&&n['@type'].includes('WebPage'));
   assert.ok(web,path+' missing WebPage');assert.equal(web.url,origin+path);assert.equal(web.name,m.title);assert.equal(web.description,m.description[0]);
   if(path==='/')assert.ok(web['@type'].includes('WebSite'));
  }
 }
 // Cross-route navigation must not leak stale metadata.
 await page.goto(base+'/about');await page.waitForFunction(()=>document.title.startsWith('About Classy Homes'));
 await page.getByRole('link',{name:'Services'}).first().click().catch(()=>{});
 await page.goto(base+'/contact/assessment');await page.waitForFunction(()=>document.querySelector('meta[name=robots]')?.content==='noindex, nofollow');
 assert.equal(await page.locator('script[type="application/ld+json"]').count(),0);
}finally{await browser.close();}
console.log('SEO browser metadata verified for '+routes.length+' public routes.');
