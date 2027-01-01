import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const ui=readFileSync(new URL('../src/pages/BuyerAssessment.tsx',import.meta.url),'utf8');
const endpoint=readFileSync(new URL('../netlify/functions/buyer-submit.mjs',import.meta.url),'utf8');
test('distress choices preserve property-led, search-led and incomplete-information states',()=>{assert.ok(ui.includes('I have heard about an opportunity but lack important details.'));assert.ok(ui.includes('distressIncomplete'));assert.ok(ui.includes('distressSearch'));assert.match(endpoint,/answers\.hasProperty!==['"]Yes['"]/);});
test('distress questions preserve unknowns and structured concern choices',()=>{for(const phrase of ['I don\'t know the reason.','I have been told the documentation is available.','The relevant matters have been examined by a professional.','No known concerns.','Not yet established.'])assert.ok(ui.includes(phrase),phrase);assert.match(ui,/priceUnknown/);assert.match(ui,/propertyMulti/);});
test('new fields are accepted by server and unknown budget is consistent',()=>{for(const key of ['priceCurrency','priceUnknown','obligationsDetail'])assert.ok(endpoint.includes(key));assert.match(endpoint,/Conflicting budget/);assert.match(endpoint,/Conflicting price/);});
test('submission remains disabled until controls are configured',()=>{assert.match(ui,/disabled=\{!buyerSubmissionReady\|\|!privacyAccepted\|\|!token\|\|submitting\}/);assert.match(endpoint,/BUYER_SUBMISSION_ENABLED/);});

const page=readFileSync(new URL('../src/pages/BuyerPage.tsx',import.meta.url),'utf8');
test('entry CTA attribution is retained separately from selectable pathway',()=>{for(const cta of ['hero','distress','assessment_section'])assert.ok(page.includes("'"+cta+"'"));assert.match(page,/sourceContext=\{\{page:/);assert.match(ui,/data-source-cta/);assert.match(ui,/setPath\(distressIntent\?'distress':'normal'\)/);assert.match(ui,/onChange=\{e=>setPath\(e.target.value\)\}/);});
test('unknown price and budget clear stale values and hide controls',()=>{assert.match(ui,/delete next\[k\]/);assert.match(ui,/a\.priceUnknown\)return false/);assert.match(ui,/a\.budgetUnknown\)return false/);});
test('general property-led assessment retains voluntary source context',()=>{assert.match(ui,/Seller, agent or developer contact or source, if voluntarily available/);});
test('review and submission model exclude inactive pathway values',()=>{assert.match(ui,/const selectedAnswers=Object\.fromEntries\(all\.filter/);assert.match(ui,/selectedAnswers\[f\[0\]\]/);});
test('assessment controls have explicit labels and grouped multi-selects',()=>{assert.match(ui,/htmlFor=\{id\}/);assert.match(ui,/<fieldset/);assert.match(ui,/<legend>/);assert.match(ui,/aria-required/);});
test('repeated CTA entries receive a new pathway preselection token',()=>{assert.match(page,/sequence:e\.sequence\+1/);assert.match(page,/entryKey=\{entry\.sequence\}/);});
test('review stage does not index past question stages',()=>{assert.match(ui,/stages\[step\]\?\.\[1\]\?\?\[\]/);});
test('submission remains gated by approved privacy and verification',()=>{const client=readFileSync(new URL('../src/lib/buyer-submission.ts',import.meta.url),'utf8');assert.match(client,/noticeAcknowledgement/);assert.match(client,/VITE_BUYER_SUBMISSION_ENABLED/);assert.match(ui,/crypto.randomUUID/);assert.match(ui,/navigate\('\/services\/buyer-page\/thank-you'\)/);});
