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
  if(!Array.isArray(s.conflicts))throw Error('Missing conflicts');
  return {...s,rules:s.lines.filter(l=>!/^depends on|^zależy od/i.test(l.text)&&/(?:^|\s)(?:if|then|must|shall|wtedy|wówczas|jeśli|jeżeli|musi|nie wolno)\s|[:=]\s*\d|[<>]=?\s*\d/i.test(l.text))};
 })};
}
