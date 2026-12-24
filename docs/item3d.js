/* Showcase viewer: spinning multi-box 3D sculpted weapons/staves/blasters, articulated multi-bone creatures,
   vehicles, sculpted 3D props and blocks. Everything it shows is generated natively by SlothMod's engine (img/showcase/).
   No libraries. window.slothShowcase is a small hook used by verification & media capture scripts. */
(function(){
'use strict';
var box=document.getElementById('item3d');if(!box)return;
var cv=box.querySelector('canvas.view'),ctx=cv&&cv.getContext&&cv.getContext('2d');if(!ctx)return;
var btns=[].slice.call(box.querySelectorAll('.picks [data-key]')),tabs=[].slice.call(box.querySelectorAll('[data-tab]')),name=box.querySelector('[data-name]');
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var S=cv.width,yaw=.56,pitch=.26,cur=0,mesh=null,spin=!reduce,drag=null,last=0,vis=true,data=null,atlas=null,skins={},m3dSkins={},sculptSkins={},propSkins={},started=false;
var LIGHT=[-.45,.75,.55];

/* ---- pixels ---- */
function pixels(im,x,y,w,h){
  var c=document.createElement('canvas');
  var rx=Math.max(0,Math.floor(x)),ry=Math.max(0,Math.floor(y)),rw=Math.max(1,Math.round(w)),rh=Math.max(1,Math.round(h));
  if(rx+rw>im.width)rw=Math.max(1,im.width-rx);
  if(ry+rh>im.height)rh=Math.max(1,im.height-ry);
  c.width=rw;c.height=rh;var g=c.getContext('2d');
  g.drawImage(im,rx,ry,rw,rh,0,0,rw,rh);
  var d=g.getImageData(0,0,rw,rh).data,px=[],i,j;
  for(j=0;j<rh;j++){px[j]=[];for(i=0;i<rw;i++){var k=(j*rw+i)*4;px[j][i]=d[k+3]>40?[d[k],d[k+1],d[k+2]]:null}}
  return px}

/* Part-local rotation (Rx * Ry * Rz in degrees around pivot). */
function rotVec(v,ang){
  var x=v[0],y=v[1],z=v[2],r=Math.PI/180,c,s,t;
  if(ang[2]){c=Math.cos(ang[2]*r);s=Math.sin(ang[2]*r);t=x*c-y*s;y=x*s+y*c;x=t}
  if(ang[1]){c=Math.cos(ang[1]*r);s=Math.sin(ang[1]*r);t=x*c+z*s;z=-x*s+z*c;x=t}
  if(ang[0]){c=Math.cos(ang[0]*r);s=Math.sin(ang[0]*r);t=y*c-z*s;z=y*s+z*c;y=t}
  return[x,y,z]}
function rotPartQuads(q,startIdx,piv,ang){
  if(!piv||!ang||(!ang[0]&&!ang[1]&&!ang[2]))return;
  for(var i=startIdx;i<q.length;i++){
    q[i].n=rotVec(q[i].n,ang);
    for(var j=0;j<4;j++){
      var p=q[i].p[j],d=rotVec([p[0]-piv[0],p[1]-piv[1],p[2]-piv[2]],ang);
      q[i].p[j]=[d[0]+piv[0],d[1]+piv[1],d[2]+piv[2]]}}}

/* Hierarchical creature bone rotation (Y-down Z*Y*X, X first). */
function rotBoneVec(v,ang){
  var x=v[0],y=-v[1],z=v[2],r=Math.PI/180,c,s,t;
  if(ang[0]){c=Math.cos(ang[0]*r);s=Math.sin(ang[0]*r);t=y*c-z*s;z=y*s+z*c;y=t}
  if(ang[1]){c=Math.cos(ang[1]*r);s=Math.sin(ang[1]*r);t=x*c+z*s;z=-x*s+z*c;x=t}
  if(ang[2]){c=Math.cos(ang[2]*r);s=Math.sin(ang[2]*r);t=x*c-y*s;y=x*s+y*c;x=t}
  return[x,-y,z]}
function xformBoneQuads(q,startIdx,boneName,boneMap){
  var b=boneMap[boneName];
  while(b){
    var ang=b.rot,piv=b.pivot||[0,0,0],sh=b.shift;
    var hasRot=ang&&(ang[0]||ang[1]||ang[2]);
    var hasSh=sh&&(sh[0]||sh[1]||sh[2]);
    if(hasRot||hasSh){
      for(var i=startIdx;i<q.length;i++){
        if(hasRot)q[i].n=rotBoneVec(q[i].n,ang);
        for(var j=0;j<4;j++){
          var p=q[i].p[j];
          if(hasRot){
            var d=rotBoneVec([p[0]-piv[0],p[1]-piv[1],p[2]-piv[2]],ang);
            p=[d[0]+piv[0],d[1]+piv[1],d[2]+piv[2]]}
          if(hasSh)p=[p[0]+sh[0],p[1]+sh[1],p[2]+sh[2]];
          q[i].p[j]=p}}}
    b=b.parent?boneMap[b.parent]:null}}

function fin(q){ /* centre the mesh and work out how big it is on screen */
  var lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9],i,j,k,r=0;
  for(i=0;i<q.length;i++)for(j=0;j<4;j++)for(k=0;k<3;k++){var v=q[i].p[j][k];if(v<lo[k])lo[k]=v;if(v>hi[k])hi[k]=v}
  var c=[(lo[0]+hi[0])/2,(lo[1]+hi[1])/2,(lo[2]+hi[2])/2];
  for(i=0;i<q.length;i++)for(j=0;j<4;j++){var p=q[i].p[j];p[0]-=c[0];p[1]-=c[1];p[2]-=c[2];r=Math.max(r,Math.sqrt(p[0]*p[0]+p[1]*p[1]+p[2]*p[2]))}
  return{q:q,r:r||1}}

/* ---- meshes ---- */
function itemMesh(px){
  var q=[],T=.5,x,y;
  function add(n,pts,col){q.push({n:n,p:pts,c:col,g:false})}
  for(y=0;y<16;y++)for(x=0;x<16;x++){var c0=px[y][x];if(!c0)continue;
    var X=x-8,Y=8-y;
    add([0,0,1],[[X,Y,T],[X+1,Y,T],[X+1,Y-1,T],[X,Y-1,T]],c0);
    add([0,0,-1],[[X+1,Y,-T],[X,Y,-T],[X,Y-1,-T],[X+1,Y-1,-T]],c0);
    if(y===0||!px[y-1][x])add([0,1,0],[[X,Y,-T],[X+1,Y,-T],[X+1,Y,T],[X,Y,T]],c0);
    if(y===15||!px[y+1][x])add([0,-1,0],[[X,Y-1,T],[X+1,Y-1,T],[X+1,Y-1,-T],[X,Y-1,-T]],c0);
    if(x===0||!px[y][x-1])add([-1,0,0],[[X,Y,-T],[X,Y,T],[X,Y-1,T],[X,Y-1,-T]],c0);
    if(x===15||!px[y][x+1])add([1,0,0],[[X+1,Y,T],[X+1,Y,-T],[X+1,Y-1,-T],[X+1,Y-1,T]],c0)}
  var m=fin(q);m.r=10.4;return m}

function sameCol(a,b){return a&&b&&a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2]}
function face(q,n,o,u,v,nu,nv,su,sv,px,flat,glow,keepAlpha){
  for(var j=0;j<nv;j++){
    var i=0;
    while(i<nu){
      var c=px?px[j]&&px[j][i]:flat;
      if(!c&&!keepAlpha)c=flat;
      if(!c){i++;continue}
      var run=1;
      if(px){
        while(i+run<nu){
          var nc=px[j]&&px[j][i+run];
          if(!nc&&!keepAlpha)nc=flat;
          if(!sameCol(c,nc))break;
          run++}}
      else run=nu-i;
      var a=[o[0]+u[0]*i*su+v[0]*j*sv,o[1]+u[1]*i*su+v[1]*j*sv,o[2]+u[2]*i*su+v[2]*j*sv];
      var ru=run*su;
      q.push({n:n,c:c,g:!!glow,p:[a,[a[0]+u[0]*ru,a[1]+u[1]*ru,a[2]+u[2]*ru],[a[0]+u[0]*ru+v[0]*sv,a[1]+u[1]*ru+v[1]*sv,a[2]+u[2]*ru+v[2]*sv],[a[0]+v[0]*sv,a[1]+v[1]*sv,a[2]+v[2]*sv]]});
      i+=run}}}

function boxMesh(q,f,t,tex,flat,glow,keepAlpha){
  var x0=f[0],y0=f[1],z0=f[2],x1=t[0],y1=t[1],z1=t[2],w=x1-x0,h=y1-y0,d=z1-z0;
  function put(nm,n,o,u,v,a,b){
    if(a<=1e-4||b<=1e-4)return;
    var px=tex(nm),nu=px&&px[0]?px[0].length:1,nv=px?px.length:1;
    face(q,n,o,u,v,nu,nv,a/nu,b/nv,px,flat,glow,keepAlpha)}
  put('north',[0,0,-1],[x1,y1,z0],[-1,0,0],[0,-1,0],w,h);
  put('south',[0,0,1],[x0,y1,z1],[1,0,0],[0,-1,0],w,h);
  put('east',[1,0,0],[x1,y1,z1],[0,0,-1],[0,-1,0],d,h);
  put('west',[-1,0,0],[x0,y1,z0],[0,0,1],[0,-1,0],d,h);
  put('top',[0,1,0],[x0,y1,z0],[1,0,0],[0,0,1],w,d);
  put('bottom',[0,-1,0],[x0,y0,z1],[1,0,0],[0,0,-1],w,d)}

function cell(c){return pixels(atlas,c[0],c[1],16,16)}
function blockMesh(b){
  var top=cell(b.top),side=cell(b.side),bot=cell(b.bottom),q=[];
  boxMesh(q,[-8,-8,-8],[8,8,8],function(n){return n==='top'?top:n==='bottom'?bot:side},null,false,false);
  var m=fin(q);m.r=12.6;return m}
function hex(c){return[parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)]}

function boxesToMesh(m,skin,turnAngle,pad){
  var q=[],boneMap=null;
  if(m.bones&&m.bones.length){
    boneMap={};
    m.bones.forEach(function(bn){boneMap[bn.name]=bn})}
  m.boxes.forEach(function(b){
    if(b.hidden)return;
    var start=q.length;
    var isCutout=boneMap&&Math.abs((b.to[1]-b.from[1]))<0.05;
    boxMesh(q,b.from,b.to,function(n){var r=b.uv&&b.uv[n];return r&&r[2]>0&&r[3]>0?pixels(skin,r[0],r[1],r[2],r[3]):null},hex(b.color||'#8a8a8a'),b.glow,isCutout);
    if(boneMap&&b.bone)xformBoneQuads(q,start,b.bone,boneMap);
    else if(b.rotation&&b.pivot)rotPartQuads(q,start,b.pivot,b.rotation)});
  var out=fin(q);out.r*=pad||1.08;out.turn=turnAngle||0;return out}

/* A sculpture: every side of every box with its corner, its two edges and its place in the skin. */
function sculptMesh(m,skin){
  var q=[];
  m.faces.forEach(function(f){
    var u=f.slice(3,6),v=f.slice(6,9),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);
    if(l<1e-4)return;
    var w=f[11],h=f[12];
    face(q,[n[0]/l,n[1]/l,n[2]/l],f.slice(0,3),u,v,w,h,1/w,1/h,pixels(skin,f[9],f[10],w,h),null,f[13],true)});
  var out=fin(q);out.r*=1.04;out.turn=Math.PI;return out}

/* ---- drawing (per-pixel orthographic Z-buffer; zero bleed-through on thin/layered 3D parts) ---- */
var isLE=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,bufs={};
function getBuf(g,W){
  var b=bufs[W];
  if(!b){var im=g.createImageData(W,W);b={im:im,u32:new Uint32Array(im.data.buffer),zb:new Float32Array(W*W)};bufs[W]=b}
  return b}
function packCol(r,g,b){return isLE?(0xff000000|(b<<16)|(g<<8)|r):((r<<24)|(g<<16)|(b<<8)|255)}
function tri(u32,zb,W,ax,ay,az,bx,by,bz,cx,cy,cz,col){
  var area=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
  if(area<0){var tx=bx,ty=by,tz=bz;bx=cx;by=cy;bz=cz;cx=tx;cy=ty;cz=tz;area=-area}
  if(area<1e-5)return;
  var x0=Math.max(0,Math.floor(Math.min(ax,bx,cx))),x1=Math.min(W-1,Math.floor(Math.max(ax,bx,cx)));
  var y0=Math.max(0,Math.floor(Math.min(ay,by,cy))),y1=Math.min(W-1,Math.floor(Math.max(ay,by,cy)));
  if(x0>x1||y0>y1)return;
  var inv=1/area,eps=-area*1e-4;
  var dw0x=by-cy,dw0y=cx-bx,dw1x=cy-ay,dw1y=ax-cx,dw2x=ay-by,dw2y=bx-ax;
  var dzx=(dw0x*az+dw1x*bz+dw2x*cz)*inv,dzy=(dw0y*az+dw1y*bz+dw2y*cz)*inv;
  var px0=x0+.5,py0=y0+.5;
  var r0=(bx-px0)*(cy-py0)-(by-py0)*(cx-px0);
  var r1=(cx-px0)*(ay-py0)-(cy-py0)*(ax-px0);
  var r2=(ax-px0)*(by-py0)-(ay-py0)*(bx-px0);
  var rz=(r0*az+r1*bz+r2*cz)*inv;
  for(var y=y0;y<=y1;y++){
    var w0=r0,w1=r1,w2=r2,z=rz,idx=y*W+x0;
    for(var x=x0;x<=x1;x++,idx++){
      if(w0>=eps&&w1>=eps&&w2>=eps&&z>zb[idx]){zb[idx]=z;u32[idx]=col}
      w0+=dw0x;w1+=dw1x;w2+=dw2x;z+=dzx}
    r0+=dw0y;r1+=dw1y;r2+=dw2y;rz+=dzy}}
function rot(v,cy,sy,cp,sp){var x=v[0]*cy+v[2]*sy,z=-v[0]*sy+v[2]*cy,y=v[1]*cp-z*sp;z=v[1]*sp+z*cp;return[x,y,z]}
function render(g,W,m,ya,pi){
  var y=ya+(m.turn||0),cy=Math.cos(y),sy=Math.sin(y),cp=Math.cos(pi),sp=Math.sin(pi),sc=W/(2.04*m.r),hw=W*.5,i,q=m.q;
  var b=getBuf(g,W),u32=b.u32,zb=b.zb;
  u32.fill(0);zb.fill(-1e9);
  for(i=0;i<q.length;i++){
    var f=q[i],n=rot(f.n,cy,sy,cp,sp);if(n[2]<=0)continue;
    var p0=rot(f.p[0],cy,sy,cp,sp),p1=rot(f.p[1],cy,sy,cp,sp),p2=rot(f.p[2],cy,sy,cp,sp),p3=rot(f.p[3],cy,sy,cp,sp);
    var l=Math.max(0,n[0]*LIGHT[0]+n[1]*LIGHT[1]+n[2]*LIGHT[2]),sh=f.g?1.12:(.54+.58*l);
    var col=packCol(Math.min(255,f.c[0]*sh|0),Math.min(255,f.c[1]*sh|0),Math.min(255,f.c[2]*sh|0));
    var x0=hw+p0[0]*sc,y0=hw-p0[1]*sc,x1=hw+p1[0]*sc,y1=hw-p1[1]*sc,x2=hw+p2[0]*sc,y2=hw-p2[1]*sc,x3=hw+p3[0]*sc,y3=hw-p3[1]*sc;
    tri(u32,zb,W,x0,y0,p0[2],x1,y1,p1[2],x2,y2,p2[2],col);
    tri(u32,zb,W,x0,y0,p0[2],x2,y2,p2[2],x3,y3,p3[2],col)}
  g.putImageData(b.im,0,0)}
function draw(){if(mesh)render(ctx,S,mesh,yaw,pitch);else ctx.clearRect(0,0,S,S)}
function frame(t){
  if(spin&&!drag&&vis){yaw+=(t-last)*.00065}
  last=t;draw();if(spin&&vis)requestAnimationFrame(frame);else started=false}
function loop(){if(spin&&vis){if(started)return;started=true;last=performance.now();requestAnimationFrame(frame)}else draw()}

/* ---- data ---- */
function meshOf(b){
  if(!data)return null;
  var kind=b.getAttribute('data-kind'),key=b.getAttribute('data-key');
  if(b._mesh)return b._mesh;
  if(kind==='model3d'&&data.models3d&&data.models3d[key]&&m3dSkins[key])b._mesh=boxesToMesh(data.models3d[key],m3dSkins[key],0,1.06);
  else if(kind==='sculpt'&&data.sculpts&&data.sculpts[key]&&sculptSkins[key])b._mesh=sculptMesh(data.sculpts[key],sculptSkins[key]);
  else if(kind==='prop'&&data.props&&data.props[key]&&propSkins[key])b._mesh=boxesToMesh(data.props[key],propSkins[key],Math.PI,1.06);
  else if(kind==='item'&&atlas&&data.items[key])b._mesh=itemMesh(cell(data.items[key]));
  else if(kind==='block'&&atlas&&data.blocks[key])b._mesh=blockMesh(data.blocks[key]);
  else if(kind==='mob'&&data.mobs[key]&&skins[key])b._mesh=boxesToMesh(data.mobs[key],skins[key],Math.PI,1.04);
  return b._mesh||null}
function thumb(b){
  var c=b.querySelector('canvas');if(!c||b._thumb)return;var m=meshOf(b);if(!m)return;
  var g=c.getContext('2d'),kind=b.getAttribute('data-kind');
  if(kind==='item'&&atlas){var p=data.items[b.getAttribute('data-key')];g.imageSmoothingEnabled=false;g.clearRect(0,0,c.width,c.height);g.drawImage(atlas,p[0],p[1],16,16,0,0,c.width,c.height)}
  else render(g,c.width,m,kind==='mob'||kind==='sculpt'?.72:kind==='prop'?.66:kind==='model3d'?.48:.75,kind==='model3d'?.22:kind==='prop'?.38:.34);
  b._thumb=true}
function ready(){btns.forEach(thumb);if(!mesh&&btns[cur]){mesh=meshOf(btns[cur]);if(mesh)loop()}}
function img(src,cb){var im=new Image();im.onload=function(){cb(im)};im.src=src}
function load(){
  if(load.done)return;load.done=true;
  var base=box.getAttribute('data-src')||'img/showcase/';
  var x=new XMLHttpRequest();x.open('GET',base+'showcase.json');
  x.onload=function(){try{data=JSON.parse(x.responseText)}catch(e){return}
    if(data.atlas)img(base+data.atlas,function(im){atlas=im;ready()});
    if(data.mobs)Object.keys(data.mobs).forEach(function(k){img(base+data.mobs[k].skin,function(im){skins[k]=im;ready()})});
    if(data.models3d)Object.keys(data.models3d).forEach(function(k){img(base+data.models3d[k].skin,function(im){m3dSkins[k]=im;ready()})});
    if(data.sculpts)Object.keys(data.sculpts).forEach(function(k){img(base+data.sculpts[k].skin,function(im){sculptSkins[k]=im;ready()})});
    if(data.props)Object.keys(data.props).forEach(function(k){img(base+data.props[k].skin,function(im){propSkins[k]=im;ready()})})};
  x.send()}

/* ---- picking ---- */
function label(b){return b.getAttribute('data-label')}
function pick(k){cur=(k+btns.length)%btns.length;var b=btns[cur],tab=b.getAttribute('data-cat');
  btns.forEach(function(x,i){x.setAttribute('aria-pressed',i===cur?'true':'false');x.hidden=x.getAttribute('data-cat')!==tab});
  tabs.forEach(function(t){t.setAttribute('aria-pressed',t.getAttribute('data-tab')===tab?'true':'false')});
  name.textContent=label(b);
  cv.setAttribute('aria-label','Spinning 3D '+label(b)+', sculpted by the SlothMod 3D art engine. Drag or use arrow keys to turn, press Enter for the next model.');
  mesh=meshOf(b);if(spin)loop();else draw()}
btns.forEach(function(b,i){b.addEventListener('click',function(){pick(i)})});
tabs.forEach(function(t){t.addEventListener('click',function(){var c=t.getAttribute('data-tab');for(var i=0;i<btns.length;i++)if(btns[i].getAttribute('data-cat')===c){pick(i);break}})});
cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY,yaw:yaw,pitch:pitch,moved:false};try{cv.setPointerCapture(e.pointerId)}catch(x){}});
cv.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>4)drag.moved=true;
  yaw=drag.yaw+dx*.012;pitch=Math.max(-1.2,Math.min(1.2,drag.pitch+dy*.01));if(!spin)draw()});
function up(){if(!drag)return;var m=drag.moved;drag=null;if(!m)pick(cur+1);else if(!spin)draw()}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',function(){drag=null});
cv.addEventListener('keydown',function(e){var k=e.key,h=true;
  if(k==='ArrowLeft')yaw-=.26;else if(k==='ArrowRight')yaw+=.26;else if(k==='ArrowUp')pitch=Math.max(-1.2,pitch-.15);else if(k==='ArrowDown')pitch=Math.min(1.2,pitch+.15);
  else if(k==='Enter'||k===' ')pick(cur+1);else h=false;
  if(h){e.preventDefault();if(!spin)draw()}});
if('IntersectionObserver' in window){
  new IntersectionObserver(function(es){var v=es[es.length-1].isIntersecting;if(v&&!vis){vis=true;loop()}else vis=v}).observe(box);
  var lz=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){lz.disconnect();load()}},{rootMargin:'600px'});lz.observe(box)}
else load();
var pz=box.querySelector('[data-spin]');
if(pz){if(reduce){pz.hidden=true}pz.addEventListener('click',function(){spin=!spin;pz.textContent=spin?'Stop spinning':'Spin';if(spin)loop()})}
if(reduce){yaw=.56}
pick(0);
window.slothShowcase={load:load,count:btns.length,
  ready:function(){return!!(data&&btns.every(function(b){return meshOf(b)}))},
  keys:function(){return btns.map(function(b){return b.getAttribute('data-key')})},
  show:function(key,y,p){spin=false;for(var i=0;i<btns.length;i++)if(btns[i].getAttribute('data-key')===key){if(i!==cur)pick(i);break}yaw=y;pitch=p;mesh=meshOf(btns[cur]);draw()}};
})();
