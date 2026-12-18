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

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function evaluate(d){
 function day(s){
  const t=Date.parse(s);
  if(!Number.isFinite(t)||new Date(t).toISOString().slice(0,10)!==s)throw Error('Expected valid ISO day');
  return t/86400000;
 }
 const current=day(d.asOf),max=number(d.maxDays);
 const records=rows(d.items).map(r=>({id:r.id,days:current-day(r.date)}));
 return {stale:records.filter(r=>r.days>max),future:records.filter(r=>r.days<0)};
}
