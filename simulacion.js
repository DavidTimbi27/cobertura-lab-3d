'use strict'
const $=id=>document.getElementById(id),T=THREE,host=$('scene')
const hours=['07:00','09:00','12:00','15:00','18:00','21:00'],extra=[0,1,2,3,1.5,.5]
let hour=3,n=20,timer=null
const spots=[[2,1.72],[5.8,2.19],[4,3.3],[6.8,.8],[3.6,.65],[1,2.85],[4.7,1.6],[7.55,2.8],[2.95,2.63],[.55,.88],[6.75,2.17],[3.87,1.85],[1.05,1.75],[5.67,.68],[2.05,3.32],[7.55,1.5],[2.93,1.76],[4.64,.54],[.5,3.55],[4.7,2.58]].map(([x,y],i)=>[x,y,1.6+.05*(i%6)])
const [apX,apY,apZ]=data.ap
const fields=[data.maps[0]],mean=a=>a.reduce((x,y)=>x+y,0)/a.length,fmt=x=>x.toFixed(2).replace('.',',')
for(const [a,b,h] of spots){
 const prev=fields.at(-1)
 fields.push(prev.map((v,i)=>{
 const dx=i%81/10-apX,dy=Math.floor(i/81)/10-apY
 const t=((a-apX)*dx+(b-apY)*dy)/(dx*dx+dy*dy||1)
 const d2=(a-apX-t*dx)**2+(b-apY-t*dy)**2
 const shadow=t>0&&t<=1?3*Math.exp(-d2/(2*.26**2))*Math.max(0,Math.min(1,(h+.12-(apZ+(1-apZ)*t))/.24)):0
 return Math.max(fields[0][i]-18,v-.2-shadow)
 }))
}
const means=fields.map(mean),palette=['492875','335aba','08adbb','9fdb5d','ffcb46'].map(s=>s.match(/../g).map(v=>parseInt(v,16)))
function rgb(v){
 const f=Math.min(3.9999,Math.max(0,(v+80)/10)),i=Math.floor(f)
 return palette[i].map((a,k)=>Math.round(a+(palette[i+1][k]-a)*(f-i)))
}
const world=new T.Scene(),cam=new T.OrthographicCamera(-5,5,4,-4,.1,100)
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
host.append(renderer.domElement)
const sky=new T.HemisphereLight(0xffffff,0xb2cde2,1.9),sun=new T.DirectionalLight(0xfff2df,2)
sun.position.set(-3,8,5);world.add(sky,sun)
const boxes=new T.BoxGeometry(),ball=new T.SphereGeometry(1,16,12),tube=new T.CylinderGeometry(1,1,1,12)
function part(parent,geo,color,x,y,z,w,d,h){
 const obj=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.75}))
 obj.position.set(x,z,-y);obj.scale.set(w,h,d);parent.add(obj);return obj
}
function box(...a){return part(world,boxes,...a)}
box(0x243c52,4,2,-.13,8.16,4.16,.24)
const pixels=new Uint8Array(81*41*4),texture=new T.DataTexture(pixels,81,41)
texture.colorSpace=T.SRGBColorSpace;texture.magFilter=texture.minFilter=T.LinearFilter
const floorMesh=new T.Mesh(new T.PlaneGeometry(8,4),new T.MeshBasicMaterial({map:texture}))
floorMesh.rotation.x=-Math.PI/2;floorMesh.position.set(4,0,-2);world.add(floorMesh)
const grid=new T.GridHelper(8,8,0xffffff,0xffffff)
grid.scale.z=.5;grid.position.set(4,.007,-2);grid.material.transparent=true;grid.material.opacity=.25;world.add(grid)
const back=new T.Group(),side=new T.Group();world.add(back,side)
function wall(g,...a){return part(g,boxes,...a)}
wall(back,0x94aaba,4,4.06,.55,8,.12,1.1)
wall(side,0xaabecb,-.06,2,1.4,.12,4,2.8)
for(let i=0;i<=8;i++)wall(back,0x415e76,i,4.06,1.95,.055,.09,1.76)
wall(back,0x415e76,4,4.06,2.83,8,.09,.06)
const windows=[]
for(let i=0;i<8;i++) windows.push(wall(back,0x93cede,i+.5,4.07,1.94,.96,.04,1.65))
wall(side,0x355369,.02,2,1.67,.08,2.48,1.14)
wall(side,0xf2fafa,.07,2,1.67,.03,2.36,1.02)
for(const [x,y,dir] of [[2,.9,1],[6,3.1,-1]]){
 box(0xf2c789,x,y,.71,2,.8,.08)
 for(const dx of [-.9,.9])for(const dy of [-.32,.32])box(0x294259,x+dx,y+dy,.34,.055,.055,.68)
 for(const dx of [-.49,.49]){
 box(0x234158,x+dx,y,.86,.07,.07,.26)
 box(0x122538,x+dx,y,1.12,.68,.07,.42)
 box(0x5bd5d5,x+dx,y+.04*dir,1.12,.61,.02,.34)
 box(0x23384d,x+dx,y+.25*dir,.775,.45,.16,.04)
 }}
box(0xffffff,apX,apY,apZ,.34,.25,.12)
for(const r of [.25,.42,.6]){
 const ring=new T.Mesh(new T.TorusGeometry(r,.015,6,48),new T.MeshBasicMaterial({color:0xffe782}))
 ring.rotation.x=Math.PI/2;ring.position.set(apX,apZ+.06,-apY);world.add(ring)
}
const persons=spots.map(([x,y,h],i)=>{
 const g=new T.Group();world.add(g);g.position.set(x,0,-y);g.scale.setScalar(h/1.75);g.rotation.y=(y<2?0:Math.PI)+.35*Math.sin(i*4)
 const shirt=[0xe55d45,0x23688e,0xf4ad40,0x684ca2,0xf3f7f7,0x00766b][i%6],skin=[0xbd7853,0xf2b987,0x88503a,0xe1a27d][i%4]
 const p=(geo,...args)=>part(g,geo,...args)
 for(const k of [-1,1]){
 p(tube,0x263a54,k*.105,0,.45,.087,.09,.8)
 p(ball,0x162537,k*.105,-.04,.075,.098,.157,.075)
 p(tube,shirt,k*.233,0,1.245,.074,.08,.31)
 p(tube,skin,k*.233,0,.975,.055,.058,.25)
 p(ball,skin,k*.233,0,.835,.06,.064,.078)
 }
 p(ball,shirt,0,0,1.14,.235,.156,.4)
 p(tube,shirt,0,0,1.05,.196,.138,.41)
 p(tube,skin,0,0,1.46,.082,.083,.14)
 p(ball,skin,0,0,1.605,.136,.145,.158)
 p(ball,i%3?0x382a26:0x684434,0,.027,1.68,.141,.14,.102)
 p(ball,skin,0,-.137,1.59,.032,.04,.034)
 const sh=p(ball,0x081d36,0,0,.018,.31,.23,.009)
 sh.material.transparent=true;sh.material.opacity=.35
 return g
})
let angle,elev,zoom
function view(){
 const w=host.clientWidth,h=host.clientHeight,ratio=w/h
 renderer.setSize(w,h)
 const scale=Math.max(3.85,5.35/ratio)/zoom
 cam.left=-scale*ratio;cam.right=scale*ratio;cam.top=scale;cam.bottom=-scale;cam.updateProjectionMatrix()
 cam.position.set(4+18*Math.sin(angle)*Math.cos(elev),1+18*Math.sin(elev),-2+18*Math.cos(angle)*Math.cos(elev))
 cam.lookAt(4,1,-2);back.visible=Math.cos(angle)>0;side.visible=Math.sin(angle)>0
 renderer.render(world,cam)
 const point=new T.Vector3(apX,apZ+.14,-apY).project(cam)
 $('ap').style.left=(1+point.x)*50+'%';$('ap').style.top=(1-point.y)*50+'%'
}
function reset(){angle=.42;elev=.66;zoom=1;view()}
const cvs=renderer.domElement
let drag=null
cvs.onpointerdown=e=>{cvs.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]}
cvs.onlostpointercapture=()=>drag=null
cvs.onpointermove=e=>{if(!drag)return;angle-=(e.clientX-drag[0])*.009;elev=Math.max(.15,Math.min(1.55,elev+(e.clientY-drag[1])*.008));drag=[e.clientX,e.clientY];view()}
cvs.onwheel=e=>{e.preventDefault();zoom=Math.min(2.6,Math.max(.7,zoom*Math.exp(-e.deltaY*.001)));view()}
$('reset').onclick=reset
function row(label,val,selected){
 return '<div class="line '+(selected?'sel':'')+'"><span>'+label+'</span><i style="background:rgb('+rgb(val)+');width:'+Math.max(1,(val+80)*2.5)+'%"></i><b>'+fmt(val)+' dBm</b></div>'
}
function update(){
 const offset=extra[hour]
 fields[n].forEach((v,i)=>pixels.set([...rgb(v-offset),255],4*i));texture.needsUpdate=true
 persons.forEach((p,i)=>p.visible=i<n)
 const bg=[0x345366,0x244859,0x244855,0x30475a,0x483d56,0x101e33][hour]
 world.background=new T.Color(bg)
 windows.forEach(p=>p.material.color.setHex([0xffd292,0x9ad9f1,0xdaf6ff,0xb4e0f3,0xffac7c,0x233961][hour]))
 sun.intensity=[1.4,1.8,2.2,2,1.3,.6][hour]
 $('count').textContent=n+' / 20';$('people').value=n
 $('badge').textContent=hours[hour]+'  ·  '+n+(n===1?' persona':' personas')
 $('extra').textContent='Hora: −'+fmt(offset)+' dB'
 $('empty').textContent=fmt(means[0]-offset)+' dBm';$('avg').textContent=fmt(means[n]-offset)+' dBm'
 $('loss').textContent=fmt(means[0]-means[n])+' dB'
 $('chart').innerHTML=[0,5,10,15,20].map(i=>row(i,means[i]-offset,n===i)).join('')
 $('day').innerHTML=hours.map((h,i)=>row(h,means[n]-extra[i],hour===i)).join('')
 Array.from($('hours').children).forEach((b,i)=>b.classList.toggle('active',i===hour))
 view()
}
function stop(){clearInterval(timer);timer=null;$('play').textContent='▶ Recorrer día'}
hours.forEach((h,i)=>{const b=document.createElement('button');b.textContent=h;b.onclick=()=>{stop();hour=i;update()};$('hours').append(b)})
$('play').onclick=()=>{if(timer)return stop();hour=0;update();$('play').textContent='Ⅱ Pausar';timer=setInterval(()=>{hour=(hour+1)%6;update()},2400)}
$('people').oninput=e=>{n=+e.target.value;update()}
$('zero').onclick=()=>{n=0;update()};$('full').onclick=()=>{n=20;update()}
$('export').onclick=()=>{
 let csv='hora,personas,media_simulada_dbm,perdida_hora_db,perdida_ocupacion_db\n'
 hours.forEach((h,i)=>means.forEach((v,k)=>csv+=[h,k,(v-extra[i]).toFixed(4),extra[i],(means[0]-v).toFixed(4)].join(',')+'\n'))
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='simulacion_diaria.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
reset();update();new ResizeObserver(view).observe(host)

