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
