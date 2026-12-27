const pick=(zh,en)=>document.documentElement.lang==='en'?en:zh
const el=id=>document.getElementById(id)
const set=(id,str)=>{el(id).textContent=str}
const theme=el('theme')
if(theme){
 theme.hidden=false
 const sync=()=>{
 const dark=document.documentElement.dataset.theme==='dark'
 theme.title=dark?pick('切换到浅色模式','Use light mode'):pick('切换到深色模式','Use dark mode')
 theme.setAttribute('aria-label',theme.title)
 }
 sync()
 theme.onclick=()=>{
 const root=document.documentElement
 root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'
 try{localStorage.setItem('blog-color',root.dataset.theme)}catch{}
 sync()
 }
}
if(el('target')){
 const svg=document.querySelector('.board svg')
 let x=16,y=12,sign=1
 const angle=a=>Number((a*180/Math.PI).toFixed(1))+'°'
 function draw(){
  const r=Math.hypot(x,y),a=Math.atan2(y,x)
  const d=Math.min(28,Math.max(4,r)),tx=d*Math.cos(a),ty=d*Math.sin(a)
  const b=sign*Math.acos(Math.max(-1,Math.min(1,(d*d-400)/384)))
  const s=a-Math.atan2(12*Math.sin(b),16+12*Math.cos(b))
  const ox=16*Math.cos(s),oy=16*Math.sin(s),other=2*a-s
  const move=(id,u,v)=>{el(id).setAttribute('cx',u);el(id).setAttribute('cy',-v)}
  const path=(id,str)=>el(id).setAttribute('d',str)
  const armPath=`M0 0L${ox} ${-oy} ${tx} ${-ty}`
  path('links',armPath)
  path('core',armPath)
  path('other',`M0 0L${16*Math.cos(other)} ${-16*Math.sin(other)} ${tx} ${-ty}`)
  path('reach',`M${tx} ${-ty}L${x} ${-y}`)
  move('tip',tx,ty)
  move('elbow',ox,oy)
  el('target').setAttribute('transform',`translate(${x} ${-y})`)
  set('xy',`(${x}, ${y}) cm`)
  set('shoulder',angle(Math.atan2(Math.sin(s),Math.cos(s))))
  set('joint',angle(b))
  const miss=Math.abs(d-r)>1e-8,one=d===4||d===28
  el('flip').disabled=one
  el('status').classList.toggle('miss',miss)
  set('status',miss?pick('不可达 · 相差 ','Out of reach · ')+Number(Math.abs(d-r).toFixed(3))+' cm':one?pick('边界 · 一种姿态','Boundary · one pose'):pick('可达 · 两种姿态','Reachable · two poses'))
 }
 const locate=(a,b)=>{x=+Math.max(-34,Math.min(34,a)).toFixed(1);y=+Math.max(-29,Math.min(29,b)).toFixed(1);draw()}
 function moveTarget(e){
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
 locate(p.x,-p.y)
 }
 svg.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;svg.setPointerCapture(e.pointerId);moveTarget(e)})
 svg.addEventListener('pointermove',e=>{if(svg.hasPointerCapture(e.pointerId)&&e.isPrimary)moveTarget(e)})
 svg.addEventListener('keydown',e=>{
 const delta={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,-1],ArrowUp:[0,1]}[e.key]
 if(delta){e.preventDefault();locate(x+delta[0],y+delta[1])}
 })
 el('flip').onclick=()=>{sign=-sign;draw()}
 el('reset').onclick=()=>{x=16;y=12;sign=1;draw()}
 draw()
}
if(el('dist')){
 const recalc=()=>{
 for(const key of ['pixel','depth','focal'])set(key+'Out',el(key).value+(key==='depth'?' mm':' px'))
 const mm=el('pixel').value*el('depth').value/el('focal').value
 set('dist',Number(mm.toFixed(2))+' mm')
 }
 document.querySelector('[data-camera]').oninput=recalc
 recalc()
}
if(el('gain')){
 const plot=()=>{
 const k=Number(el('gain').value)
 const series=Array.from({length:13},(_,n)=>10*Math.pow(1-k,n))
 const max=Math.ceil(Math.max(...series.map(Math.abs)))
 const coords=series.map((v,i)=>[40+404*i/12,95-75*v/max])
 set('high',max);set('low','−'+max)
 set('gainOut',k)
 el('plot').setAttribute('points',coords.map(p=>p.join(',')).join(' '))
 el('points').replaceChildren(...coords.map(([x,y])=>{
 const point=document.createElementNS('http://www.w3.org/2000/svg','circle')
 point.setAttribute('cx',x);point.setAttribute('cy',y);point.setAttribute('r',3.3);return point
 }))
 const msg=k===0?pick('位置不变','Stationary'):k<1?pick('单调收敛','Monotonic convergence'):k===1?pick('一步到达','One step'):k<2?pick('振荡收敛','Damped oscillation'):k===2?pick('等幅振荡','Sustained oscillation'):pick('振荡发散','Growing oscillation')
 set('summary',msg+pick(' · 第 12 步误差 ',' · Error at step 12  ')+Number(series[12].toPrecision(4))+' mm')
 }
 el('gain').oninput=plot;plot()
}
