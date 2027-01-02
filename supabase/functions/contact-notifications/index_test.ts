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

Deno.test('all supported Contact services produce both message types',()=>{
 for(const service of ['property_buying','property_selling','distress_property_buying','distress_property_selling','property_development','smart_homes','facility_management','land_banking','investment_consultancy','property_letting','real_estate_consultancy','unsure']){
  const prospect=message({...row,service},'prospect_confirmation',false);
  const internal=message({...row,service},'internal_review',false);
  assert(prospect.subject.length>0&&prospect.text.length>0&&internal.subject.length>0&&internal.text.length>0);
 }
});
Deno.test('reply-enabled acknowledgement does not promise a response time',()=>{
 const m=message(row,'prospect_confirmation',true);
 assert(m.text.includes('reply to this email')&&!/within \d+|response time|guarantee/i.test(m.text));
});
Deno.test('unknown service and message type fail closed',()=>{
 for(const [r,t] of [[{...row,service:'unknown'},'prospect_confirmation'],[row,'unknown']] as const){
  let rejected=false;try{message(r,t,false);}catch{rejected=true;}assert(rejected);
 }
});
Deno.test('empty hypothesis does not become a negative prospect judgment',()=>{
 const m=message(row,'internal_review',false);
 assert(m.text.includes('No approved automated hypothesis matched.')&&!m.text.includes('not qualified'));
});
