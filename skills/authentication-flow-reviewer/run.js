async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 if(!Array.isArray(d.events)||!d.events.length)throw Error('No events');
 let signedIn=false;
 const unexpectedViews=[];
 d.events.forEach((e,i)=>{
  if(e==='login')signedIn=true;
  else if(['logout','expired'].includes(e))signedIn=false;
  else if(e==='protected-view'){if(!signedIn)unexpectedViews.push(i+1)}
  else throw Error('Unsupported event');
 });
 return {unexpectedViews,signedIn};
}
