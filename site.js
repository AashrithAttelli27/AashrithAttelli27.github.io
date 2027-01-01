const $ = selector => document.querySelector(selector)
const dialog = $('dialog')
const homeTitle = document.title
const tags = p => '<div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>'
let current
let trigger

function graphic(p) {
  if(p.visual==='digit'){
    const {pixels,scores} = fixture
    const svg = '<svg role="img" aria-label="28 by 28 test image of a seven" viewBox="0 0 28 28" shape-rendering="crispEdges">'+
      pixels.map(n=>'<rect fill="white" x="'+n%28+'" y="'+Math.floor(n/28)+'" width="1" height="1"/>').join('')+'</svg>'
    const max = Math.max(...scores)
    const bars = scores.map((s,i)=>'<div class="'+(s===max?'max':'')+'">'+i+'<i style="width:'+Math.round(46*Math.abs(s)/Math.max(...scores.map(Math.abs)))+'%;background:'+(s<0?'#a8b5c8':s===max?'#2056df':'#77a2ff')+'"></i>'+s+'</div>').join('')
    return '<figure><div class="chart">'+svg+'<div class="scores"><span class="score-legend">Digit · raw score</span>'+bars+'</div></div><figcaption>Bar length shows magnitude. Gray bars indicate negative scores. Digit 7 had the highest score. This single example checks arithmetic and does not measure accuracy across a dataset.</figcaption></figure>'
  }
  if(p.table) return '<figure><table>'+p.table.map((r,i)=>{
    const cell = i?'td':'th'
    return '<tr>'+r.map(c=>'<'+cell+'>'+c+'</'+cell+'>').join('')+'</tr>'
  }).join('')+'</table><figcaption>'+p.caption+'</figcaption></figure>'
  return ''
}
function route(){
  current=projects.find(p=>location.hash==='#project/'+p.id)
  if(!current){
    if(location.hash.startsWith('#project/')){
      history.replaceState(null,'','#projects')
      $('#projects').scrollIntoView()
    }
    dialog.close()
    document.title = homeTitle
    return
  }
  const p=current
  document.title=p.title+' — Aashrith Attelli'
  $('#category').textContent=p.group+' / '+(p.status||'Project notes')
  const sources=p.links?.map(([name,url])=>'<a class="textlink" href="'+url+'">'+name+'</a>').join('')||''
  $('article').innerHTML='<h2 id="detail-title">'+p.title+'</h2><div class="role">'+p.role+'</div>'+tags(p)+'<p class="lead">'+p.lead+'</p><div class="sources">'+sources+'</div><section class="exhibit"></section>'+
    p.sections.map(([title,body],i)=>'<h3>'+title+'</h3><p>'+body+'</p>'+(i===(p.figure??0)?graphic(p):'')).join('')+
    '<div class="between"><button class="copy-link">Copy project link</button><button class="next">Next project</button></div>'
  mountExhibit(p,$('.exhibit'))
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
  $('.close').focus({preventScroll:true})
  $('.copy-link').onclick=async e=>{
    const b=e.currentTarget
    try {await navigator.clipboard.writeText(location.href);b.textContent='Link copied'}
    catch {window.prompt('Copy this project link',location.href)}
  }
  $('.next').onclick=()=>{
    const order = projects.map(item=>'#project/'+item.id)
    history.replaceState(history.state,'',order[(order.indexOf(location.hash)+1)%order.length])
    route()
  }
}
$('#projects').addEventListener('click',e=>{
  const a=e.target.closest('a.card')
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return
  e.preventDefault()
  trigger=a
  history.pushState({fromGrid:true},'',a.hash)
  route()
})
function dismiss(){
  if(history.state?.fromGrid && trigger){history.back();return}
  history.replaceState(null,'','#projects')
  route()
  $('#projects').scrollIntoView()
}
dialog.oncancel=e=>{e.preventDefault();dismiss()}
dialog.onclick=e=>{if(e.target===dialog)dismiss()}
dialog.onclose=()=>{if(trigger?.isConnected)trigger.focus({preventScroll:true})}
$('.close').onclick=dismiss
window.addEventListener('hashchange',route)
route()
