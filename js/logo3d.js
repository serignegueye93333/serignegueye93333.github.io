(function(){
var cv=document.getElementById('logo3d'),hero=document.querySelector('.hero');if(!cv||!window.THREE)return;
var T=THREE,RM=matchMedia('(prefers-reduced-motion:reduce)').matches,rd;
try{rd=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){return}
rd.setPixelRatio(Math.min(devicePixelRatio,2));
var sc=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,60);cam.position.z=10;
var grp=new T.Group();sc.add(grp);
var uni={t:{value:-.6},map:{value:null}},front;
new T.TextureLoader().load('assets/img/logo-red.png',function(tx){
 tx.anisotropy=8;uni.map.value=tx;var S=4.4,N=30,D=.014;
 for(var i=N-1;i>=1;i--){var f=1-i/N,m=new T.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.35,color:new T.Color(.18+.5*f,.18+.5*f,.18+.5*f)});
  var p=new T.Mesh(new T.PlaneGeometry(S,S),m);p.position.z=-i*D;grp.add(p)}
 front=new T.Mesh(new T.PlaneGeometry(S,S),new T.ShaderMaterial({uniforms:uni,transparent:true,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D map;uniform float t;varying vec2 v;void main(){vec4 c=texture2D(map,v);if(c.a<.35)discard;float s=smoothstep(.14,0.,abs(v.x*.7+v.y*.7-t));gl_FragColor=vec4(c.rgb*1.05+vec3(.6,.45,.45)*s,1.);}'}));
 front.position.z=.02;grp.add(front);hero.classList.add('gl')});
function ring(r,rx,ry,o){var m=new T.Mesh(new T.TorusGeometry(r,.012,8,160),new T.MeshBasicMaterial({color:0xe0252f,transparent:true,opacity:o}));m.rotation.set(rx,ry,0);grp.add(m);return m}
var r1=ring(3.2,1.25,.2,.75),r2=ring(3.7,.4,1.2,.45);
var N=170,P=new Float32Array(N*3),sp=[];for(var i=0;i<N;i++){var a=Math.random()*6.28,r=3+Math.random()*3.5;P[i*3]=Math.cos(a)*r;P[i*3+1]=(Math.random()-.5)*8;P[i*3+2]=Math.sin(a)*r-1;sp.push(.004+Math.random()*.012)}
var pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(P,3));
grp.add(new T.Points(pg,new T.PointsMaterial({color:0xff6a70,size:.045,transparent:true,opacity:.8})));
var tx=0,ty=0,cx=0,cy=0,vis=true,clock=new T.Clock();
function size(){var w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;rd.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();var vw=2*10*Math.tan(17.5*Math.PI/180)*cam.aspect;
 if(cam.aspect>1.15){grp.position.set(vw*.28,.45,0);grp.scale.setScalar(.78)}else{grp.position.set(0,1.6,0);grp.scale.setScalar(.4)}}
new ResizeObserver(size).observe(cv);size();
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(cv);
addEventListener('pointermove',function(e){tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5});
function loop(){requestAnimationFrame(loop);if(!vis)return;var t=clock.getElapsedTime();
 cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;
 grp.rotation.y=cx*.9+(RM?0:Math.sin(t*.5)*.35);grp.rotation.x=cy*.5;
 r1.rotation.z=t*.25;r2.rotation.z=-t*.18;r1.rotation.x=1.25+Math.sin(t*.4)*.12;
 uni.t.value=-.4+((t*.32)%2.2);
 var a=pg.attributes.position.array;for(var i=0;i<N;i++){a[i*3+1]+=sp[i];if(a[i*3+1]>4)a[i*3+1]=-4}pg.attributes.position.needsUpdate=true;
 rd.render(sc,cam)}
loop();
})();
