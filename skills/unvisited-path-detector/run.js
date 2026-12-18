async function run(graph) {
  if(!graph?.nodes?.length||!Array.isArray(graph.edges)) throw Error('Expected navigation graph');
  const unvisited=[],unknown=[],unconfirmed=[];
  for(const node of graph.nodes) {
    if(!node.controlsKnown) {unknown.push(node.id);continue}
    const matches=(event,c)=>event.from===node.id&&event.action==='tap'&&
      (event.control&&c.id?event.control===c.id&&(!event.label||event.label===c.label):
       event.label===c.label&&node.controls.filter(x=>x.label===c.label).length===1);
    for(const c of node.controls) {
      if(graph.edges.some(e=>matches(e,c))) continue;
      const item={view:node.id,control:c.id,label:c.label,observations:node.observations};
      if(graph.unresolved.some(e=>matches(e,c))) unconfirmed.push(item);
      else unvisited.push(item);
    }
  }
  return {...graph,unvisited,unknown,unconfirmed};
}
