import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
const read=p=>readFileSync(p,'utf8');
const origin='https://classyhomes.classygroups.com';
const publicRoutes=['/','/about','/services','/services/buyer-page','/services/seller-page','/contact','/contact/assessment','/contact/assessment/thank-you','/gde','/gde/de-rawlings','/thank-you','/services/buyer-page/thank-you','/privacy-policy','/terms-of-use'];
const functional=['/contact/assessment','/contact/assessment/thank-you','/thank-you','/services/buyer-page/thank-you','/privacy-policy','/terms-of-use'];
test('prelaunch robots and sitemap agree: no indexable URLs or advertised sitemap',()=>{
 const robots=read('public/robots.txt').split('\n').map(x=>x.trim().toLowerCase()).filter(x=>x&&!x.startsWith('#'));
 assert.deepEqual(robots,['user-agent: *','disallow: /']);
 const sitemap=read('public/sitemap.xml');
 assert.match(sitemap,/<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
 assert.equal((sitemap.match(/<loc>/g)||[]).length,0);
 assert.doesNotMatch(robots.join('\n'),/^(?:sitemap|allow):/m);
});
test('public route manifest covers actual App routes and excludes compatibility/admin routes',()=>{
 const app=read('src/App.tsx');
 const paths=[...app.matchAll(/<Route path="([^"]+)"/g)].map(x=>x[1]);
 const publicPaths=paths.filter(p=>p!=='*'&&!p.startsWith('/admin')&&p!=='/gde/de-rawlings/thank-you');
 assert.deepEqual(new Set(publicPaths),new Set(publicRoutes));
 assert.equal(new Set(publicRoutes).size,publicRoutes.length);
 for(const p of functional)assert.ok(publicRoutes.includes(p));
 assert.match(app,/pathname: "\/thank-you"/);
});
test('SEO engine applies production canonical, noindex, schema and social parity',()=>{
 const seo=read('src/lib/seo.ts');
 assert.ok(seo.includes(origin));assert.ok(seo.includes('meta.canonicalOrigin ?? PRODUCTION_ORIGIN'));
 for(const x of ["setMeta('property', 'og:title', title)","setMeta('name', 'twitter:title', title)","setMeta('property', 'og:description', meta.description)","setMeta('name', 'twitter:description', meta.description)","setMeta('property', 'og:url', url)","meta.noindex && functional ? 'noindex, nofollow' : 'noindex'"])assert.ok(seo.includes(x),x);
 for(const p of functional)assert.ok(seo.includes("'"+p+"'"));
 assert.match(seo,/@type': \['WebPage','WebSite'\]/);
});
test('every public page explicitly opts out of indexing before launch',()=>{
 const pages=['HomePage','AboutPage','ServicesPage','BuyerPage','SellerPage','ContactPage','ContactAssessmentPage','ContactAssessmentThankYouPage','GdePage','PropertyPage','ThankYouPage','BuyerThankYouPage','PrivacyPolicyPage','TermsOfUsePage','NotFoundPage'];
 for(const page of pages)assert.match(read('src/pages/'+page+'.tsx'),/noindex\s*:\s*true/,page);
 assert.match(read('index.html'),/<meta name="robots" content="noindex"\s*\/>/);
});
