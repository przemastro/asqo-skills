async function run(review) {
  if(!review?.deadEnds||!Array.isArray(review.edges)) throw Error('Expected route review');
  const flows=[];
  let path=[],seen=new Set();
  function flush() {
    if(path.length) {
      const actions=path.filter(e=>e.action==='tap').map(e=>e.label||e.control||'tap');
      if(actions.length) flows.push({status:'hypothesis',actions,from:path[0].from,to:path.at(-1).to,
        evidence:path.map(e=>[e.screen,e.next])});
    }
    path=[];seen=new Set();
  }
  for(const e of review.edges) {
    if(e.action==='back'||e.from===e.to) {flush();continue}
    if(path.length&&path.at(-1).next!==e.screen) flush();
    seen.add(e.from);
    path.push(e);
    if(seen.has(e.to)) flush();
  }
  flush();
  return {...review,flows};
}
