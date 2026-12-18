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
 const reverse=new Map();
 for(const s of stories(d)){
  if(!Array.isArray(s.depends))throw Error('Missing dependencies');
  for(const id of s.depends){
   if(!reverse.has(id))reverse.set(id,[]);
   reverse.get(id).push(s.id);
  }
 }
 const impact=[...reverse.keys()].map(id=>{
  const visited=new Set([id]);
  for(const key of visited)for(const child of reverse.get(key)||[])visited.add(child);
  visited.delete(id);
  return {id,affected:[...visited]};
 });
 return {...d,impact};
}
