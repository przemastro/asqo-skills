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

function evaluate(data){
 const seen=new Set();
 return {stories:rows(data).map((s,i)=>{
  if(typeof s.text!=='string'||!s.text.trim()) throw Error('Missing story text');
  const lines=s.text.split(/\r?\n/).map((t,j)=>({n:j+1,text:t.trim().replace(/^[-*#]+\s*/,'')})).filter(l=>l.text);
  if(!lines.length||lines.length>500) throw Error('Empty or oversized story');
  const id=String(s.id||lines[0].text.match(/\b[A-Z][A-Z0-9]+-\d+\b/)?.[0]||s.file||'story-'+(i+1));
  if(seen.has(id)) throw Error('Duplicate story ID');
  seen.add(id);
  const role=lines.map(l=>l.text.match(/^(?:as (?:an? )?|jako )(.+?)[, ]+\s*(?:i want|chcę|chce)\s+(.+?)(?:,?\s+(?:so that|aby|żeby)\s+(.+))?$/i)).find(Boolean);
  return {id,file:s.file,title:lines[0].text,actor:role?.[1]??null,goal:role?.[2]??null,benefit:role?.[3]??null,lines};
 })};
}
