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
 const cases=[],pending=[];
 for(const s of stories(d)){
  if(!Array.isArray(s.criteria))throw Error('Missing acceptance review');
  if(!s.criteria.length)pending.push(s.id);
  s.criteria.forEach((c,i)=>{
   const id=s.id+'/'+(i+1);
   if(!c.complete||c.steps.filter(x=>x.kind!=='extra').map(x=>x.kind).join(',')!=='given,when,then'){pending.push(id);return}
   const item={id,requirement:s.id,preconditions:[],actions:[],expected:[]};
   let key;
   for(const step of c.steps){
    if(step.kind!=='extra')key={given:'preconditions',when:'actions',then:'expected'}[step.kind];
    item[key].push({line:step.n,text:step.text});
   }
   cases.push(item);
  });
 }
 return {cases,pending};
}
