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
 const files=rows(d.files);
 const paths=strings(files.map(f=>f.path));
 const tests=paths.filter(p=>/(?:^|\/)(?:__tests__|tests?|specs?)\/|\.(?:test|spec)\./i.test(p));
 return {needsTestEvidence:tests.length===0&&paths.some(p=>/\.(js|ts|java|kt|swift|py|go|tsx)$/.test(p)),tests,
  migrations:paths.filter(p=>/migration|\.sql$/i.test(p)),dependencies:paths.filter(p=>/lock|package\.json|pom\.xml|gradle/.test(p)),binary:files.filter(f=>f.binary).map(f=>f.path)};
}
