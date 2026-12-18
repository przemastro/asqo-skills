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
 const questions=[];
 for(const s of stories(d)){
  if(!Array.isArray(s.blockers))throw Error('Missing testability review');
  const ask=(question,lines=[])=>questions.push({id:s.id,question,lines});
  for(const c of s.conflicts)ask('Która wartość jest właściwa dla pola '+c.key+' i w jakich warunkach?',c.values.map(v=>v.line));
  for(const l of s.ambiguities)ask('Jakim mierzalnym kryterium zastąpić „'+l.text+'”?',[l.n]);
  for(const gap of s.gaps)ask('Jak uzupełnić wymaganie „'+gap+'”?');
  for(const id of s.depends)ask('Które zachowania zależą od '+id+'?');
 }
 return {...d,questions};
}
