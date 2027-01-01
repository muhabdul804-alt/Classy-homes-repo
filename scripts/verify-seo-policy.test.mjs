import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
const read=p=>readFileSync(p,'utf8');
const origin='https://classyhomes.classygroups.com';
const publicRoutes=['/','/about','/services','/services/buyer-page','/services/seller-page','/contact','/contact/assessment','/contact/assessment/thank-you','/gde','/gde/de-rawlings','/thank-you','/services/buyer-page/thank-you','/privacy-policy','/terms-of-use'];
const functional=['/contact/assessment','/contact/assessment/thank-you','/thank-you','/services/buyer-page/thank-you'];
test('public robots and sitemap permit crawling and enumerate public pages',()=>{
 const robots=read('public/robots.txt').split('\\n').map(x=>x.trim().toLowerCase()).filter(x=>x&&!x.startsWith('#'));
 assert.deepEqual(robots,['user-agent: *','allow: /','sitemap: https://classyhomes.classygroups.com/sitemap.xml']);
 const sitemap=read('public/sitemap.xml');
 assert.match(sitemap,/<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
 const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1].replace(origin,''));
 assert.deepEqual(new Set(urls),new Set(['/','/about','/services','/services/buyer-page','/services/seller-page','/contact','/privacy-policy','/terms-of-use','/gde','/gde/de-rawlings']));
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
test('SEO engine applies production canonical and functional-route noindex only',()=>{
 const seo=read('src/lib/seo.ts');
 assert.ok(seo.includes(origin));assert.ok(seo.includes('meta.canonicalOrigin ?? PRODUCTION_ORIGIN'));
 for(const x of ["setMeta('property', 'og:title', title)","setMeta('name', 'twitter:title', title)","setMeta('property', 'og:description', meta.description)","setMeta('name', 'twitter:description', meta.description)","setMeta('property', 'og:url', url)","functional ? 'noindex, nofollow' : 'index, follow'"])assert.ok(seo.includes(x),x);
 for(const p of functional)assert.ok(seo.includes("'"+p+"'"));
 assert.match(seo,/@type': \['WebPage','WebSite'\]/);
});
test('public HTML defaults to indexing while functional pages remain noindex in the SEO engine',()=>{
 assert.match(read('index.html'),/<meta name="robots" content="index, follow"\s*\/>/);
 const seo=read('src/lib/seo.ts');
 assert.match(seo,/functional \? 'noindex, nofollow' : 'index, follow'/);
});
