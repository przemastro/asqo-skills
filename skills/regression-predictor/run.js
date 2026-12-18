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

function norm(s){
 if(typeof s!=='string'||!s.trim())throw Error('Missing text');
 return s.normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ');
}

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function evaluate(d){
 const defects=rows(d.defects);
 return {ranking:strings(d.changes).map(area=>{
  const xs=defects.filter(x=>norm(x.area)===norm(area));
  return {area,score:xs.length+xs.filter(x=>x.reopened).length,evidence:xs.map(x=>x.id)};
 }).sort((a,b)=>b.score-a.score)};
}
