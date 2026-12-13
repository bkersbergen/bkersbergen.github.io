(()=>{
'use strict';
const host=document.getElementById('academic-atlas');
const data=host.atlasData;
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
*{box-sizing:border-box} :host{display:block;--bg:var(--bs-body-bg,#fff);--ink:var(--bs-body-color,#333);--line:var(--bs-border-color,color-mix(in srgb,var(--ink) 20%,var(--bg)));--muted:color-mix(in srgb,var(--ink) 78%,var(--bg));--tint:color-mix(in srgb,var(--ink) 5%,var(--bg));--mint:var(--bs-link-color,var(--ink));color:var(--ink);background:var(--bg);font:inherit;letter-spacing:normal;line-height:1.45}header,nav,.row,.controls,.brand,.tags{display:flex;align-items:center;gap:12px}header,.row{justify-content:space-between}header{padding:0 4vw;border-bottom:1px solid var(--line);height:78px;background:var(--bg)}.brand{font-size:24px;white-space:nowrap}button,input,a{font:inherit;color:inherit}button{background:none;border:none;cursor:pointer;padding:0;text-align:left}button:hover,a:hover{color:var(--mint)}nav{height:100%;gap:30px}nav button{height:100%;color:var(--muted);border-bottom:2px solid transparent;font-size:15px}nav button.active{border-color:var(--mint);color:var(--mint)}.search{position:relative;width:235px}input[type=search]{border:1px solid var(--line);background:var(--bg);border-radius:22px;padding:10px 15px;width:100%;font-size:14px}#results{position:absolute;background:var(--bg);z-index:10;max-height:55vh;overflow:auto;right:0;width:min(330px,90vw);border-radius:12px;box-shadow:0 18px 40px #0006}
main{width:92%;max-width:1550px;margin:30px auto}h1,h2,h3,p{margin:0}h1,h2,h3{font-size:clamp(1.35rem,3vw,2rem);line-height:1.24}h2{font-size:29px}h3{font-size:21px}p,.muted,small{color:var(--muted)}small{font-size:13px}.eyebrow{font-size:12px;color:var(--mint);text-transform:uppercase;letter-spacing:2px;font-weight:600;margin-bottom:8px}article{display:grid;grid-template-columns:1fr minmax(335px,30%);margin:24px 0 15px;border:1px solid var(--line);border-radius:20px;overflow:hidden;background:var(--bg)}.stage{position:relative;min-width:0;background:var(--bg)}#canvas{height:clamp(480px,59vh,760px)}#canvas svg{width:100%;height:100%;touch-action:none}svg [data-act]{cursor:pointer}svg [data-act]:hover{filter:brightness(1.45)}aside{border-left:1px solid var(--line);max-height:clamp(480px,59vh,760px);overflow:auto;padding:25px;scrollbar-color:var(--line) transparent}aside p{font-size:15px;margin:10px 0 17px}.person{display:flex;gap:12px;align-items:center;width:100%;border-top:1px solid var(--line);padding:14px 0}.person span{display:block;font-weight:500;line-height:1.35}.person small{display:block;margin-top:4px;font-weight:400}.avatar{display:grid;place-items:center;background:var(--tint);color:var(--ink);font-size:16px;width:44px;height:44px;flex-shrink:0;border-radius:50%;overflow:hidden}.avatar img{width:100%;height:100%;object-fit:cover;filter:grayscale(.9)}.big{width:84px;height:84px;margin:15px 0;font-size:28px}.tags{flex-wrap:wrap;gap:6px;margin:13px 0}.pill,.controls button,#tools button{border:1px solid var(--line);border-radius:22px;padding:7px 13px;font-size:14px;background:var(--bg)}.pill:hover,.controls button:hover,#tools button:hover{border-color:var(--mint)}.tags button{color:var(--c);background:color-mix(in srgb,var(--c) 9%,transparent);border:none;padding:5px 10px}.controls{border:1px solid var(--line);padding:16px 24px;border-radius:16px;background:var(--bg);gap:22px}.controls button{color:var(--mint);min-width:88px;text-align:center}.range{flex:1}.range input{width:100%;accent-color:var(--mint);cursor:pointer;margin:0}.range .row{font-size:13px;color:var(--muted)}#tools{position:absolute;bottom:10px;left:12px;display:flex;gap:5px}#tools button{font-size:14px;padding:7px 12px}.foot{margin-top:19px;color:var(--muted);font-size:14px}a{color:var(--mint)}dialog{max-width:min(590px,90vw);background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:16px;padding:26px}dialog p{margin:15px 0}dialog::backdrop{background:#020811bd}#results button{padding:12px 15px}#tip{position:fixed;pointer-events:none;background:var(--ink);color:var(--bg);padding:7px 11px;border-radius:8px;font-size:14px;max-width:260px;z-index:9}#tip:empty{display:none}.stat{text-align:right;font-size:15px}#title p{margin-top:6px}
@media(max-width:910px){header{flex-wrap:wrap;height:auto;padding-top:13px}nav{order:3;width:100%;height:42px;justify-content:center}article{display:block}aside{max-height:460px;border:0;border-top:1px solid var(--line)}#canvas{height:clamp(320px,74vw,570px)}.stat{display:none}main{margin:21px auto}h1{font-size:36px}.controls{flex-wrap:wrap;gap:10px;padding:12px}.range{flex-basis:100%;order:3}.controls button{margin-left:auto}.brand{font-size:19px;gap:5px}.search{width:42%}input[type=search]{padding:9px}.foot{align-items:flex-start}#title p{font-size:14px}aside{padding:18px}article{margin-top:16px}.controls{position:sticky;bottom:5px;z-index:3}}

header{padding:0;height:66px}main{width:100%;margin:1.5rem 0}
nav button,.controls button,.pill,h1,h2,h3{font-family:var(--bs-heading-font-family,inherit);font-weight:600;letter-spacing:.075em;text-transform:uppercase}
nav button,.controls button,.pill{font-size:.77rem}h1,h2,h3{color:var(--bs-heading-color,inherit)}
h2{font-size:1.24rem}h3{font-size:1rem}
article,dialog,.controls,input[type=search],.pill,.controls button,#tools button,#results{border-radius:var(--bs-border-radius,0)}
button:focus-visible,input:focus-visible{outline:2px solid var(--mint);outline-offset:2px}
button:hover,.person:hover,.controls,.avatar{background:var(--tint)}.tags button{color:color-mix(in srgb,var(--c) 72%,var(--ink))}
.person{line-height:1.35}.person span{overflow-wrap:anywhere}#canvas svg{overflow:visible}#canvas{overflow:hidden}
@media(max-width:910px){header{height:auto;justify-content:center}nav{gap:20px}.search{width:100%}#canvas{height:clamp(300px,72vw,540px)}}
</style>
<header><nav><button>Fields</button><button>World map</button><button>Family tree</button></nav><div class=search><input type=search placeholder="Search scholars…" aria-label="Search scholars or institutions"><div id=results></div></div></header>
<main><div class=row><div id=title><div class=eyebrow>Barrie Kersbergen · Academic genealogy</div><h1 id="viewTitle"></h1><p></p></div><div class=stat></div></div>
<article><div class=stage><div id=canvas></div><div id=tools></div></div><aside>Loading the atlas…</aside></article>
<div class=controls><div><b id=g></b><br><small id=scope></small></div><div class=range><input aria-label="Generations back" type=range min=0><div class=row><span>Barrie · 2025</span><span id=end></span></div></div><button id=play>Play</button></div>
<div class="row foot"><span>Based on Barrie Kersbergen’s academic family tree</span><button id="sources">Sources &amp; method</button></div></main>
<dialog><div class=row><h2>Sources &amp; method</h2><button class=pill id="dismiss">Close</button></div>
<p>The 236 names, institutions, years and 281 links come from Barrie Kersbergen’s 2025 PDF. The earliest links may describe teaching or intellectual mentorship. A generation is the shortest number of links back from Barrie. Years are shown as recorded, not as birth dates.</p>
<p>Fields are editorial interpretations of scholars’ work. Modern categories simplify historical disciplines. A scholar may appear in several fields, once in each pair. Missing tags mean that a field was left open. These classifications are provisional.</p>
<p>Each map point represents an approximate city center for a listed institution. Some affiliations use a historical location. Lines join linked scholars’ institutions and do not establish travel. Scholars without locations stay in the tree. Geography from <a href="https://www.naturalearthdata.com/">Natural Earth</a> with modern borders.</p>
<p>Selected profiles include short original notes. Wikipedia links open in English. Available thumbnails load from Wikimedia for matched articles. Follow the article and select its image to see the creator and license.</p></dialog>
<div id=tip></div>`;
const $=q=>root.querySelector(q),side=$('aside'),canvas=$('#canvas'),slider=$('[type=range]'),search=$('[type=search]'),res=$('#results'),tip=$('#tip')
const D=['Mathematics','Logic','Computing','Philosophy','Theology','Law','Humanities','Medicine','Life sciences','Earth sciences','Astronomy','Physics'],C=['#008675','#1672bf','#5750c7','#9143b4','#b13987','#c22f51','#c45424','#a46c00','#688328','#268255','#087a96','#4967bd'].map(c=>'color-mix(in srgb, '+c+' 78%, var(--ink))')
let N,E,F,M,B,R,all,gen,max,seen,tab=0,filter=[],city='',person=null,focus=11,timer,paths,cam,base,cache={},art=''
const nameOf=i=>N[i][2],btn=(act,t,cl='pill')=>'<button class="'+cl+'" data-act="'+act+'">'+t+'</button>',color=f=>C[D.indexOf(f)],matches=i=>filter.every(f=>F[i].includes(f))
async function init(){
 ;[[N,E],F,M,B,R]=data
 all=N.map((_,i)=>i);paths=[[0]]

 let queue=[0];for(let i of queue)for(let [a,b] of E)if(i===b&&!paths[a]){paths[a]=[...paths[b],a];queue.push(a)}
 gen=paths.map(p=>p.length-1);max=Math.max(...gen);slider.max=slider.value=max;$('#end').textContent=max+' generations back'
 draw()
}
function draw(){
 seen=all.filter(i=>gen[i]<=+slider.value)
 if(!seen.includes(person))person=null
 if(!seen.includes(focus))focus=seen.at(-1)
 root.querySelectorAll('nav button').forEach((b,i)=>{b.classList.toggle('active',i===tab);b.onclick=()=>{tab=i;city='';person=null;draw()}})
 $('#viewTitle').textContent=['Where fields meet','A geography of mentorship','Academic family tree'][tab]
 $('#title p').textContent=['Select a field or a ribbon to see which scholars connect the disciplines.','Explore university cities and the academic links between them.','Choose a scholar to trace a shortest path back to Barrie.'][tab]
 $('.stat').innerHTML=seen.length+' scholars &nbsp;·&nbsp; '+E.filter(([a,b])=>seen.includes(a)&&seen.includes(b)).length+' links<br><small>'+new Set(seen.flatMap(i=>F[i])).size+' fields &nbsp;·&nbsp; '+new Set(seen.flatMap(i=>M.places[i])).size+' cities</small>'
 $('#g').textContent=+slider.value===max?'All generations':'Generation '+slider.value
 $('#scope').textContent=seen.length+' of 236 scholars'
 $('#tools').innerHTML=tab?btn('plus','+')+btn('minus','−')+btn('fit','Reset view')+(tab===1?btn('world','World'):btn('full','Full tree')):''
 if(!tab)chords();else if(tab===1)map();else tree()
 panel()
}
function chords(){
 let sets=D.map(f=>seen.filter(i=>F[i].includes(f))),pair=sets.map((a,i)=>sets.map((b,j)=>i===j?[]:a.filter(k=>b.includes(k))))
 let weights=sets.map(a=>Math.sqrt(a.length)+1.2),total=weights.reduce((a,b)=>a+b),start=-1.52,arcs='',links='',ticks='',r=202
 let xy=(a,d=r)=>[Math.cos(a)*d,Math.sin(a)*d],arc=(a,b,d)=>'M'+xy(a,d)+' A'+d+' '+d+' 0 0 1 '+xy(b,d)
 let slots=weights.map((w,i)=>{
 let a=start,b=a+w/total*2*Math.PI-.042,m=(a+b)/2;start=b+.042
 let [x,y]=xy(m,235),anchor=Math.abs(x)<48?'middle':x>0?'start':'end',f=D[i],n=sets[i].length
 let op=!n?.22:!filter.length||filter.includes(f)?1:.5
 arcs+='<g tabindex="0" role="button" data-act="field:'+i+'" data-tip="'+f+' · '+n+' scholars" opacity="'+op+'"><path d="'+arc(a,b,214)+'" stroke="'+C[i]+'" stroke-width="13" fill="none"/><path d="'+arc(a,b,224)+'" stroke="'+C[i]+'" opacity=".35" fill="none"/><text x="'+x+'" y="'+(y+(anchor==='middle'&&y>0?12:0))+'" text-anchor="'+anchor+'" fill="'+C[i]+'" font-size="16" font-weight="550">'+f+'<tspan x="'+x+'" dy="18" font-size="14" fill="var(--muted)">'+n+'</tspan></text></g>'
 let s=a,tot=pair[i].flat().length||1,out=[]
 for(let k=11;k>0;k--){let j=(i+k)%12,end=s+(b-a)*pair[i][j].length/tot;out[j]=[s,end];s=end}
 return out})
 for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){
 let n=pair[i][j].length;if(!n)continue
 let [a,b]=slots[i][j],[c,d]=slots[j][i],id='r'+i+'_'+j,show=filter.every(f=>[D[i],D[j]].includes(f))
 let [x,y]=xy((a+b)/2),[u,v]=xy((c+d)/2)
 links+='<linearGradient gradientUnits="userSpaceOnUse" id="'+id+'" x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'"><stop stop-color="'+C[i]+'"/><stop offset="1" stop-color="'+C[j]+'"/></linearGradient><path tabindex="0" role="button" data-act="pair:'+i+','+j+'" data-tip="'+D[i]+' + '+D[j]+' · '+n+'" fill="url(#'+id+')" stroke="var(--bg)" stroke-width="1" opacity="'+(show?filter.length?.85:.57:.055)+'" d="'+arc(a,b,r)+' Q0 0 '+xy(c)+' A202 202 0 0 1 '+xy(d)+' Q0 0 '+xy(a)+'Z"/>'
 }
 canvas.innerHTML='<svg style="touch-action:auto" viewBox="-355 -273 710 546">'+links+arcs+'</svg>'
}
function avatar(i,big=false){return '<div class="avatar '+(big?'big':'')+'" data-img="'+i+'">'+nameOf(i).split(' ').filter(Boolean).map(s=>s[0]).slice(0,2).join('')+'</div>'}
function portraits(){
 root.querySelectorAll('[data-img]').forEach(async el=>{
 let i=el.dataset.img;if(!B[i])return
 cache[i]??=fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(B[i][0])).then(r=>r.json()).then(o=>o.thumbnail?.source).catch(()=>null)
 let url=await cache[i];if(!url?.startsWith('https://upload.wikimedia.org/'))return
 let img=new Image();img.alt='';img.onload=()=>el.replaceChildren(img);img.src=url
 })
}
const tags=fs=>'<div class=tags>'+fs.map(f=>'<button class=pill style="--c:'+color(f)+'" data-act="field:'+D.indexOf(f)+'">'+f+'</button>').join('')+'</div>'
function list(ids,mode='fields'){return ids.map(i=>btn('person:'+i,avatar(i)+'<span>'+nameOf(i)+'<small>'+(mode==='fields'?F[i].join(' · ')||'Unclassified':N[i][3]||'Generation '+gen[i])+'</small></span>','person')).join('')||'<p>No scholars here yet. Increase the generation or clear your selection.</p>'}
function panel(){
 let ids=seen.filter(matches),multi=ids.filter(i=>F[i].length>1)
 let html=filter.length?'<div class=row><small>Active fields</small>'+btn('clear','Clear')+'</div>'+tags(filter):''
 if(person!=null){
 let i=person,b=B[i],wiki='https://en.wikipedia.org/'+(b?'wiki/'+encodeURIComponent(b[0]):'w/index.php?search='+encodeURIComponent(nameOf(i)))
 html=btn('back','Back to list')+avatar(i,true)+'<h2>'+nameOf(i)+'</h2><small>Generation '+gen[i]+' · '+(N[i][3]||'Institution unlisted')+'</small>'+tags(F[i])+(b?'<p>'+b[1]+'</p>':'')+'<p><a target="_blank" rel="noopener" href="'+wiki+'">'+(b?'Wikipedia':'Search Wikipedia')+'</a>'+(R[i]?' · <a target="_blank" rel="noopener" href="'+R[i]+'">Field source</a>':'')+'</p><div class=tags>'+btn('trace:'+i,'Trace lineage')+(M.places[i].length?btn('locate:'+i,'Show on map'):'')+'</div><h3>Linked teachers</h3>'+ (E.some(([a,k])=>k===i)?list(E.filter(([a,k])=>k===i).map(e=>e[0])):'<p>No earlier links recorded.</p>')
 }else if(!tab){
 let featured=[3,16,77,232,68,11,43,196,115,14,1,95,118]
 let order=Array.from(new Set([...featured,...Object.keys(B).map(Number),...all])).filter(i=>ids.includes(i)&&(filter.length||F[i].length>1))
 html+='<details><summary style="cursor:pointer;margin-bottom:12px;color:var(--mint)">Choose fields</summary>'+tags(D)+'</details><div class=eyebrow>'+(filter.length?'Selection':'Across disciplines')+'</div><h2>'+(filter.length?ids.length+' matching scholars':multi.length+' scholars span fields')+'</h2><p>'+(filter.length?'Choose a scholar to explore their work and lineage.':'Each ribbon joins two fields. Its width at each end shows that pair’s share of the field’s overlaps.')+'</p>'+list(order.length?order:ids)
 }else if(tab===1){
 let local=ids.filter(i=>city?M.places[i].includes(city):M.places[i].length)
 html+='<div class=eyebrow>University locations</div><h2>'+(city||new Set(local.flatMap(i=>M.places[i])).size+' cities')+'</h2><p>'+local.length+' scholars · '+(city?'Institutions in this city':'Select a dot to explore a city. '+(ids.length-local.length)+' without locations.')+'</p>'+(city?btn('cities','All cities')+list(local,'city'):Object.keys(M.cities).map(c=>[c,local.filter(i=>M.places[i].includes(c)).length]).filter(a=>a[1]).sort((a,b)=>b[1]-a[1]).map(([c,n])=>btn('city:'+c,'<span>'+c+' · '+n+'</span>','person')).join(''))
 }else{
 html+='<div class=eyebrow>Shortest path · '+gen[focus]+' steps</div><h2>'+nameOf(focus)+'</h2><p>From Barrie through successive generations. Select a name to open a profile.</p>'+list(paths[focus],'tree')+'<h3>Explore scholars</h3>'+list(ids)
 }
 side.innerHTML=html;side.scrollTop=0;portraits()
}
function frame(html,bounds){
 canvas.innerHTML='<svg><g>'+html+'</g></svg>'
 base=bounds;fit(bounds)
}
function fit([x,y,w,h]){
 let a=canvas.clientWidth/canvas.clientHeight,W=Math.max(w,h*a),H=W/a
 cam=[x+(w-W)/2,y+(h-H)/2,W,H];update()
}
function update(){canvas.firstChild.setAttribute('viewBox',cam.join(' '))}
function zoom(k,u=.5,v=.5){let [x,y,w,h]=cam;if(w*k<(tab===1?.4:100)||w*k>(tab===1?950:16000))return;cam=[x+u*w*(1-k),y+v*h*(1-k),w*k,h*k];update()}
const proj=([x,y])=>[x,-y*1.48]
function map(){
 if(!art)art=['land','borders'].map((key,i)=>'<path fill="'+(i?'none':'var(--tint)')+'" stroke="var(--line)" stroke-width=".06" d="'+M[key].map(r=>'M'+r.map(p=>proj(p).map(n=>n.toFixed(3)).join(',')).join('L')+'Z').join('')+'"/>').join('')
 let ids=seen.filter(matches),s='',dots='',labels=[],cities=Object.keys(M.cities).map(c=>[c,ids.filter(i=>M.places[i].includes(c)).length]).filter(a=>a[1]).sort((a,b)=>b[1]-a[1])
 for(let [a,b] of E)if(ids.includes(a)&&ids.includes(b))for(let c of M.places[a])for(let d of M.places[b]){
 if(c===d||city&&![c,d].includes(city))continue
 let [x,y]=proj(M.cities[c]),[u,v]=proj(M.cities[d])
 s+='<path d="M'+[x,y]+' Q'+[(x+u)/2,(y+v)/2-Math.abs(x-u)*.17]+' '+[u,v]+'" stroke="var(--mint)" opacity=".46" stroke-width=".10" fill="none"/>'
 }
 for(let [c,n] of cities){
 let [x,y]=proj(M.cities[c]),r=.22+Math.sqrt(n)*.095
 dots+='<g data-act="city:'+c+'" data-tip="'+c+' · '+n+'"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(city===c?'#ffc365':'var(--mint)')+'" stroke="var(--bg)" stroke-width=".09"/>'
 if((!city&&labels.length<10&&!labels.some(([u,v])=>Math.abs(u-x)<9&&Math.abs(v-y)<3))||city===c){labels.push([x,y]);dots+='<text x="'+x+'" y="'+(y-r-.38)+'" text-anchor="middle" fill="var(--ink)" stroke="var(--bg)" stroke-width=".35" paint-order="stroke" font-size=".94">'+c+'</text>'}
 dots+='</g>'
 }
 let [x,y]=city?proj(M.cities[city]):[0,0]
 frame(art+s+dots,city?[x-7,y-5,14,10]:[-6,-87,35,34])
}
function tree(){
 let path=paths[focus],s='',nodes='',xs=[],ys=[]
 for(let [a,b,d] of E)if(seen.includes(a)&&seen.includes(b)){
 let on=path.includes(a)&&path.includes(b)
 s+='<path d="'+d+'L'+N[b].slice(0,2)+'" fill="none" stroke="'+(on?'var(--mint)':'var(--line)')+'" stroke-width="'+(on?4:1.6)+'"/>'
 }
 for(let i of seen){
 let [x,y,n,m,w]=N[i],on=path.includes(i),c=color(F[i][0])||'var(--muted)'
 if(on){xs.push(x-w/2,x+w/2);ys.push(y)}
 nodes+='<g data-act="person:'+i+'" data-tip="'+n+'" transform="translate('+x+' '+y+')" opacity="'+(matches(i)||on?1:.26)+'"><rect x="'+(-w/2-7)+'" y="-19" width="'+(w+14)+'" height="38" rx="8" fill="'+(on?'var(--tint)':'var(--bg)')+'" stroke="'+(on?'var(--mint)':c)+'"/><text text-anchor="middle" y="5" font-size="14" fill="var(--ink)" textLength="'+Math.min(w,n.length*7)+'" lengthAdjust="spacingAndGlyphs">'+n+'</text></g>'
 }
 frame(s+nodes,[Math.min(...xs)-35,Math.min(...ys)-45,Math.max(...xs)-Math.min(...xs)+70,Math.max(...ys)-Math.min(...ys)+120])
}
function stop(){clearInterval(timer);timer=null;$('#play').textContent='Play'}
$('#play').onclick=()=>{if(timer)return stop();if(+slider.value===max)slider.value=0;person=null;city='';draw();$('#play').textContent='Pause';timer=setInterval(()=>{slider.stepUp();draw();if(+slider.value===max)stop()},1050)}
slider.oninput=()=>{stop();draw()}
function act(a){
 stop();tip.textContent='';let [k,t]=a.split(':'),i=+t
 if(k==='plus'||k==='minus')return zoom(k==='plus'?.65:1.55)
 if(k==='fit')return fit(base)
 if(k==='world')return fit([-180,-135,360,270])
 if(k==='full')return fit([-40,-20,4570,4120])
 person=null
 if(k==='field'){if(tab!==0)filter=[];tab=0;let f=D[i];filter=filter.includes(f)?filter.filter(v=>v!==f):filter.length<2?[...filter,f]:[f]}
 if(k==='pair')filter=t.split(',').map(j=>D[j])
 if(k==='clear')filter=[]
 if(k==='person'){person=i;if(gen[i]>+slider.value)slider.value=gen[i];if(tab===2)focus=i}
 if(k==='city')city=t
 if(k==='cities')city=''
 if(k==='trace'){tab=2;focus=i;filter=[]}
 if(k==='locate'){tab=1;city=M.places[i][0];filter=[]}
 if(k==='person'&&gen[i]<=+slider.value&&seen.includes(i)&&tab!==2)panel();else draw()
 if(innerWidth<=910)(['city','person','pair','field'].includes(k)?side:canvas).scrollIntoView({block:'nearest'})
}
let drag,moved=false
canvas.onpointerdown=e=>{moved=false;if(tab)drag=[e.clientX,e.clientY,...cam]}
window.addEventListener('pointermove',e=>{
 if(drag){let [a,b,x,y,w,h]=drag;if(Math.hypot(a-e.clientX,b-e.clientY)>4)moved=true;if(moved){cam=[x+(a-e.clientX)*w/canvas.clientWidth,y+(b-e.clientY)*h/canvas.clientHeight,w,h];update()}}
 let t=e.composedPath()[0]?.closest?.('[data-tip]');tip.textContent=!drag&&t?t.dataset.tip:'';tip.style.left=Math.min(e.clientX+10,innerWidth-265)+'px';tip.style.top=Math.min(e.clientY+12,innerHeight-65)+'px'
})
for(const type of ['pointerup','pointercancel'])window.addEventListener(type,()=>drag=null)
canvas.onwheel=e=>{if(!tab)return;e.preventDefault();let r=canvas.getBoundingClientRect();zoom(Math.exp(e.deltaY*.001),(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)}
root.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(e.target!==search){res.innerHTML='';search.value=''}if(b&&!(moved&&canvas.contains(b)))act(b.dataset.act);moved=false})
let norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
search.oninput=search.onfocus=()=>{res.innerHTML=list(all.filter(i=>norm(nameOf(i)+' '+N[i][3]+' '+F[i].join(' ')).includes(norm(search.value.trim()))),'city')}
search.onkeydown=e=>{if(e.key==='Escape')res.innerHTML='';if(e.key==='Enter')res.querySelector('button')?.click()}
canvas.onkeydown=e=>{if(e.target.dataset.act&&['Enter',' '].includes(e.key)){e.preventDefault();act(e.target.dataset.act)}}
window.addEventListener('resize',()=>{if(tab)fit(base)})
$('#sources').onclick=()=>$('dialog').showModal()
$('#dismiss').onclick=()=>$('dialog').close()
init()
})();
