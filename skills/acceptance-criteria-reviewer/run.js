async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function rows(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>!x||typeof x!=='object'||Array.isArray(x))) throw Error('Expected 1 to 500 records');
 return xs;
}

function stories(d){
 return rows(d.stories).map(s=>{
  if(typeof s.id!=='string'||!s.id||!Array.isArray(s.lines)||!s.lines.length||s.lines.some(l=>!Number.isInteger(l.n)||typeof l.text!=='string')) throw Error('Expected numbered story lines');
  return s;
 });
}

function evaluate(d){
 return {stories:stories(d).map(s=>{
  const criteria=[];
  let group;
  for(const l of s.lines){
   if(/^(scenario|scenariusz)\s*:/i.test(l.text)){group=null;continue}
   const m=l.text.match(/^(given|zakładając|mając|when|kiedy|gdy|then|wtedy|wówczas|and|oraz|i|but|ale)\s+(.+)/i);
   if(!m) continue;
   const k=/^(given|zakładając|mając)$/i.test(m[1])?'given':/^(when|kiedy|gdy)$/i.test(m[1])?'when':/^(then|wtedy|wówczas)$/i.test(m[1])?'then':'extra';
   if(!group&&k==='extra') continue;
   if(!group||k==='given'){group={steps:[]};criteria.push(group)}
   group.steps.push({...l,kind:k});
  }
  for(const c of criteria)c.complete=c.steps.filter(t=>t.kind!=='extra').map(t=>t.kind).join(',')==='given,when,then';
  return {...s,criteria};
 })};
}
