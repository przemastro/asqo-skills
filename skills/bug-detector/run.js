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

function evaluate(d){
 const candidates=[],unknown=[],matched=[];
 const checks=rows(d.checks);
 strings(checks.map(c=>c.id));
 for(const c of checks){
  if(!Object.hasOwn(c,'expected')||!Object.hasOwn(c,'actual')){unknown.push(c.id);continue}
  if([c.expected,c.actual].some(v=>v!==null&&!['number','string','boolean'].includes(typeof v)))throw Error('Expected scalar values');
  if(c.expected===c.actual)matched.push(c.id);else candidates.push(c);
 }
 return {candidates,unknown,matched};
}
