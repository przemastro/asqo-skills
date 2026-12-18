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

function evaluate(d){
 const ranked=rows(d.ranked),minutes=d.minutes??60;
 if(!Number.isInteger(minutes)||minutes<1||minutes>1440||ranked.some(x=>!x.id||!Number.isInteger(x.score)||x.score<1||x.score>25)) throw Error('Invalid charter inputs');
 const sum=ranked.reduce((n,x)=>n+x.score,0);
 const parts=ranked.map(x=>({id:x.id,quota:minutes*x.score/sum,minutes:Math.floor(minutes*x.score/sum)}));
 const left=minutes-parts.reduce((n,p)=>n+p.minutes,0);
 for(const p of [...parts].sort((a,b)=>(b.quota-b.minutes)-(a.quota-a.minutes)).slice(0,left))p.minutes++;
 return {charters:parts.filter(p=>p.minutes).map(({id,minutes})=>({id,minutes,mission:'Explore '+id+' including interruption and recovery',evidence:['path','expected','actual']})),deferred:parts.filter(p=>!p.minutes).map(p=>p.id)};
}
