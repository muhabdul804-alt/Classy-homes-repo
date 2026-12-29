import {message} from './index.ts';
const assert=(v:unknown)=>{if(!v)throw Error('assertion failed');};
const row={id:'test-id',created_at:'2026-12-29T00:00:00Z',contact_name:'QA Tester',contact_detail:'qa@example.invalid',service:'property_buying',service_category:'property_sales_acquisition',answers:{Question:'Answer'},source_context:{origin_page:'contact'},qualification_summary:{evidence:[{question:'Question',answer:'Answer'}],hypotheses:[],unresolved_questions:[],recommended_next_move:'Review',recommendation_basis:'Manual review'},property_context:null,lead_subtype:null};
Deno.test('prospect template uses approved service acknowledgement and omits reply when disabled',()=>{
 const m=message(row,'prospect_confirmation',false);
 assert(m.subject==="We've received your enquiry — Classy Homes");
 assert(m.text.includes('Hello QA,')&&m.text.includes('Property Buying')&&!m.text.includes('reply to this email')&&!m.text.includes('test-id'));
});
Deno.test('internal template separates evidence and advisory recommendation',()=>{
 const m=message(row,'internal_review',false);
 assert(m.text.includes('WORKING HYPOTHESES — NOT CONFIRMED FACTS')&&m.text.includes('Question: Answer')&&m.text.includes('RECOMMENDED NEXT MOVE')&&m.text.includes('test-id'));
});
Deno.test('header input is normalized',()=>{
 const m=message({...row,contact_name:'QA\nInjected'},'internal_review',false);
 assert(!m.subject.includes('\n'));
});
