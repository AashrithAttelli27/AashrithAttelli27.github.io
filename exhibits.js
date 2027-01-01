// Each exhibit identifies the origin of the data so visitors can tell saved runs
// from examples that reproduce a small part of the design in their browser.
const exhibit = (title, source, choices, draw) => ({title,source,choices,draw})
const sample = 'Worked example'
const result = (body, note) => body+'<figcaption>'+note+'</figcaption>'
const format = n=>n.toLocaleString('en-US',{maximumFractionDigits:4})
const flow = cells => '<div class="flow">'+cells.map(([name,value,on])=>
  '<div class="'+(on?'active':'')+'"><small>'+name+'</small><b>'+value+'</b></div>').join('')+'</div>'
const graph = (rows,unit='')=>{
  const max=Math.max(...rows.map(r=>r[1]))
  return '<div class="plot">'+rows.map(([name,v,highlight])=>
    '<div class="measure"><span>'+name+'</span><div><i class="'+(highlight?'highlight':'')+'" style="width:'+100*v/max+'%"></i></div><b>'+format(v)+unit+'</b></div>').join('')+'</div>'
}
const exhibits = {
 cache:exhibit('What changes under contention?','8 threads · five-run medians · Intel i7-9750H',['Uniform keys','One hot key','p99 latency'],i=>{
   if(i===2) return result(graph([['1 shard',99.78],['16 shards',23.93,true]],' µs'),
     'Uniform workload. One operation in 32 was timed. Each bar shows the median of the five runs’ 99th-percentile latencies.')
   const rates=i?[1.10,1.33]:[0.71,4.68]
   return result(graph([['1 shard',rates[0]],['16 shards',rates[1],true]],' M/s'),
     'Millions of operations per second. '+(i?'Most requests still compete for the same lock.':'Independent keys can update different recency lists at the same time.'))
 }),
 stepvm:exhibit('Inside the second loop iteration','Sum of squares · execution trace',['Multiply','Add','Store'],i=>
   result(flow([['Step',[27,28,29][i]],['Stack after',['1, 4','5','Empty'][i],true],['Sum',[1,1,5][i]]]),
     ['The top two operands are both 2. Multiplying leaves 4 above the previous sum of 1.','Adding 1 and 4 leaves 5 on the stack. The variable still holds 1.','The store pops 5 into sum. Undo restores the old value of 1 and pushes 5 back onto the stack.'][i])),
 queue:exhibit('What if the return is sent twice?','Local demo · one unit, three borrowers',['Requested','Returned','Retried'],i=>
   result(flow([['Holder',i?'Lin':'Ada',true],['Waiting',i?'Sam':'Lin, Sam'],['Events',i?5:3]]),
    ['Ada holds the only scope. Two borrowers are waiting in ticket order.','Ada returns the scope. The same transaction promotes Lin and records both changes.','The retry receives the original receipt. Lin keeps the scope and the event count stays at five.'][i])),
 cnn:exhibit('Where the time goes','RTL simulation + calculated timing',['Engine cycles','Serial transfer'],i=>i?
   result(graph([['UART packet',68.49],['Inference',0.7832,true]],' ms'),'Calculated for 789 bytes at 115,200 baud and a 100 MHz engine. The input link takes about 87 times as long as classification.'):
   result(graph([['Load input tiles',62400,true],['Other work',15923]]),'Gathering data accounts for 79.7% of the 78,323 simulated cycles. Serial transfer is outside this count.')),
 fem:exhibit('Compare matrix orderings','Five-run medians · Bump_2911',['Serial','64 threads','GPU'],i=>{
   const [a,b]=[[1166.3413,1181.4837],[109.1859,107.4032],[13.4155,13.5423]][i]
   return result(flow([['Original',a.toFixed(2)+' s'],['Reordered',b.toFixed(2)+' s'],['Change',((b/a-1)*100).toFixed(2)+'%',true]]),
     (b<a?'The solve saved '+(a-b).toFixed(2)+' seconds.':'Reordering added '+(b-a).toFixed(2)+' seconds to the median solve.')+' Setup and reordering time are excluded.')
 }),

 inference:exhibit('Follow a multimodal request','Execution model',['Vision encoding','Prefill','Decode'],i=>
   result(flow([['Input',['Image patches','Text + visual tokens','Previous token'][i]],['GPU work',['Vision encoder','Prompt processing','Next-token step'][i],true],['Output',['Embeddings','First token','Next token'][i]]]),
    ['The encoder converts pixels into features and projects them into the language model’s representation.','The model processes the prompt and visual embeddings together, builds a key-value cache and produces the first output token.','Each step reuses the cache, adds the newest token and predicts another. Longer sequences change the amount of cached state the GPU must read.'][i])),
 aether:exhibit('Which signal wins?',sample,['Normal','Stall','Branch + stall','Flush + branch'],i=>
   result(flow([['Current PC','0x1000'],['Action',['Advance','Hold','Redirect','Flush'][i]],['Next PC',['0x1004','0x1000','0x2000','0x3000'][i],true]]),
   'The fetch stage gives reset highest priority, followed by flush, branch redirect, stall and sequential execution. The addresses here are illustrative.')),
}
function mountExhibit(p,element){
  const demo=exhibits[p.id]
  const name='demo-'+p.id
  element.innerHTML='<div class="origin">'+demo.source+'</div><h3 id="'+name+'">'+demo.title+'</h3>'+
    '<div class="options" role="group" aria-labelledby="'+name+'">'+demo.choices.map(label=>'<button type="button">'+label+'</button>').join('')+
    '</div><figure aria-live="polite" aria-atomic="true"></figure>'
  const controls=element.querySelectorAll('button')
  function select(index){
    controls.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
    element.querySelector('figure').innerHTML=demo.draw(index)
  }
  controls.forEach((b,i)=>{b.onclick=()=>select(i)})
  select(0)
}
