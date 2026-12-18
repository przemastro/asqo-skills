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

function norm(s){
 if(typeof s!=='string'||!s.trim())throw Error('Missing text');
 return s.normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ');
}

function evaluate(d){
 return {hints:rows(d.messages).map(m=>{
  const s=norm(m.text);
  return {id:m.id,generic:/^(error|błąd|something went wrong|coś poszło nie tak)[.!]?$/.test(s),technical:/exception|stacktrace|traceback/.test(s),recoverySuggested:/retry|try again|check|contact|ponów|spróbuj|sprawdź|skontaktuj/.test(s)};
 })};
}
