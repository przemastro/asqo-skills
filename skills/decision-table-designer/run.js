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

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function combinations(d){
 const names=Object.keys(d.factors??{});
 if(names.length<2||names.length>10||names.some(k=>!k.trim()))throw Error('Use 2 to 10 factors');
 let cases=[{}];
 for(const k of names){
  const values=strings(d.factors[k]);
  if(cases.length*values.length>1024)throw Error('Maximum 1024 combinations');
  cases=cases.flatMap(c=>values.map(v=>({...c,[k]:v})));
 }
 return {names,cases};
}

function evaluate(d){
 const {names,cases}=combinations(d);
 const rules=rows(d.rules);
 for(const r of rules){
  if(typeof r.then!=='string'||!r.then.trim()||!r.when||typeof r.when!=='object'||Array.isArray(r.when)||Object.entries(r.when).some(([k,v])=>!names.includes(k)||!d.factors[k].includes(v)))throw Error('Invalid rule');
 }
 const table=cases.map(conditions=>{
  const outcomes=[...new Set(rules.filter(r=>Object.entries(r.when).every(([k,v])=>conditions[k]===v)).map(r=>r.then))];
  return {conditions,outcomes};
 });
 return {table,gaps:table.filter(r=>!r.outcomes.length).length,conflicts:table.filter(r=>r.outcomes.length>1).length};
}
