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
 const items=stories(d).map(s=>{
  if(!Array.isArray(s.rules))throw Error('Missing rules');
  const depends=[...new Set(s.lines.filter(l=>/^(depends on|zależy od)\s*:/i.test(l.text)).flatMap(l=>l.text.match(/[A-Z][A-Z0-9]+-\d+/g)||[]))];
  return {...s,depends};
 });
 const byId=new Map(items.map(s=>[s.id,s])),external=new Set(),done=new Set(),path=[],cycles=[];
 function visit(id){
  if(!byId.has(id)){external.add(id);return}
  if(path.includes(id)){cycles.push([...path.slice(path.indexOf(id)),id]);return}
  if(done.has(id))return;
  path.push(id);byId.get(id).depends.forEach(visit);path.pop();done.add(id);
 }
 items.forEach(s=>visit(s.id));
 return {stories:items,external:[...external],cycles};
}
