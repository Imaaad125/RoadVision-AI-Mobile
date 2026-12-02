const test=require('node:test'),a=require('node:assert/strict');const {baseUrl,boxPixels,fitBox,parseResult}=require('./core.cjs');
test('base URL validation',()=>{a.equal(baseUrl('https://example.com/'),'https://example.com');a.throws(()=>baseUrl('ftp://example.com'));});
test('normalized xywh conversion',()=>a.deepEqual(boxPixels([.25,.25,.25,.5],'normalized_xywh',800,400),[200,100,400,300]));
test('letterbox alignment',()=>a.deepEqual(fitBox([200,100,400,300],800,400,400,400),{left:100,top:150,width:100,height:100}));
test('invalid API data rejected',()=>a.throws(()=>parseResult({},800,400)));
test('nested FastAPI v1 response',()=>{const r=parseResult({schema_version:'1.0',image:{width:600,height:300},classification:{class_scores:['D00','D10','D20','D40'].map((class_code,i)=>({class_code,score:i===3?.8:.1}))},detection:{bbox_format:'xyxy',detections:[{class_code:'D40',score:.9,bbox:[20,30,100,150]}]},agreement:{class_set_agreement:false},summary:{requires_review:true,disclaimer:'Not a safety certificate.'}},800,400);a.equal(r.width,600);a.equal(r.height,300);a.equal(r.scores.D40,.8);a.deepEqual(r.detections[0].box,[20,30,100,150]);a.equal(r.agreement,'Models disagree');a.match(r.review,/Human review required/);});
test('empty detections are valid',()=>a.equal(parseResult({detections:[],classification_scores:{D00:0,D10:0,D20:0,D40:0}},800,400).detections.length,0));
