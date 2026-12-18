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
  if(!Array.isArray(s.ambiguities))throw Error('Missing ambiguity review');
  const keys=new Map();
  for(const l of s.lines){
   const m=l.text.match(/^([\p{L}][\p{L}\d _.-]{0,60}?)\s*[:=]\s*(.+)$/u);
   if(!m||/^(scenario|scenariusz|depends on|zależy od|ac)$/i.test(m[1]))continue;
   const k=m[1].toLowerCase();
   if(!keys.has(k))keys.set(k,[]);
   keys.get(k).push({line:l.n,value:m[2]});
  }
  const conflicts=[...keys].filter(([,v])=>new Set(v.map(x=>x.value)).size>1).map(([key,values])=>({key,values}));
  return {...s,conflicts};
 })};
}
