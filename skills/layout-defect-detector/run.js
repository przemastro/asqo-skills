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

function boxes(d){
 const xs=rows(d.elements);
 strings(xs.map(x=>x.id));
 for(const r of xs)if(![r.x,r.y,r.width,r.height].every(Number.isFinite)||r.width<0||r.height<0)throw Error('Invalid element bounds');
 return xs;
}

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function evaluate(d){
 const xs=boxes(d);
 if(!number(d.width)||!number(d.height))throw Error('Invalid viewport');
 const overflow=xs.filter(x=>x.x<0||x.y<0||x.x+x.width>d.width||x.y+x.height>d.height).map(x=>x.id);
 const overlaps=[];
 for(const [i,a] of xs.entries())for(const b of xs.slice(i+1)){
  if(a.interactive&&b.interactive&&Math.min(a.x+a.width,b.x+b.width)>Math.max(a.x,b.x)&&Math.min(a.y+a.height,b.y+b.height)>Math.max(a.y,b.y))overlaps.push([a.id,b.id]);
 }
 return {overflow,overlaps};
}
