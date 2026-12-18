async function run(review) {
  if(!Array.isArray(review?.unvisited)||!Array.isArray(review?.unconfirmed)) throw Error('Expected coverage review');
  const candidates=[],inconclusive=[];
  for(const node of review.nodes) {
    const out=review.edges.filter(e=>e.from===node.id);
    if(out.some(e=>e.to!==node.id&&e.action!=='back')) continue;
    const evidence={view:node.id,observations:node.observations};
    const taps=out.filter(e=>e.action==='tap'&&e.to===node.id);
    if(taps.length>=2) candidates.push({...evidence,reason:'repeated-no-change',steps:taps.map(e=>e.screen)});
    else if(review.coverage?.partial!==false||!node.controlsKnown||
      review.unvisited.some(c=>c.view===node.id)||review.unresolved.some(e=>e.from===node.id))
      inconclusive.push(evidence);
    else if(out.some(e=>e.action==='back')) candidates.push({...evidence,reason:'back-only'});
    else if(!node.controls.length&&!out.length) candidates.push({...evidence,reason:'no-observed-exit'});
    else inconclusive.push(evidence);
  }
  return {...review,deadEnds:{candidates,inconclusive}};
}
