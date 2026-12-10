(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var h=$('.nav'),pg=$('#pg'),bg=$('.hero .bg'),hero=$('.hero'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('[data-w]').forEach(function(p){var t=p.textContent.trim().split(/\s+/);p.textContent='';t.forEach(function(x){var s=document.createElement('span');s.className='wd';s.textContent=x+' ';p.appendChild(s)})});
function sc(){var y=scrollY,m=document.documentElement.scrollHeight-innerHeight;h.classList.toggle('solid',y>40);pg.style.transform='scaleX('+(m>0?y/m:0)+')';
 if(bg&&y<innerHeight*1.2&&!RM)bg.style.transform='translateY('+y*.25+'px)';
 $$('[data-w]').forEach(function(p){var r=p.getBoundingClientRect(),k=Math.max(0,Math.min(1,(innerHeight*.85-r.top)/(r.height+innerHeight*.3))),w=$$('.wd',p),n=Math.round(k*w.length);w.forEach(function(s,i){s.classList.toggle('on',i<n||RM)})})}
sc();addEventListener('scroll',sc,{passive:true});addEventListener('resize',sc);
var b=$('.burger'),n=$('nav');if(b)b.addEventListener('click',function(){b.setAttribute('aria-expanded',n.classList.toggle('open'))});
function rev(){$$('.rv:not(.in),.stg:not(.in),.bud:not(.in)').forEach(function(e){if(e.getBoundingClientRect().top<innerHeight*.94)e.classList.add('in')})}
function par(){if(RM)return;$$('[data-par]').forEach(function(e){var r=e.parentNode.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)e.style.transform='translateY('+((r.top+r.height/2-innerHeight/2)*-.14)+'px)'})}
addEventListener('scroll',function(){rev();par()},{passive:true});addEventListener('load',function(){rev();par()});rev();par();setTimeout(rev,600);
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,to=+el.dataset.count,t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1800),v=to*(1-Math.pow(1-k,3));el.textContent=(el.dataset.pre||'')+Math.round(v).toLocaleString('fr-FR')+(el.dataset.suf||'');if(k<1&&!RM)requestAnimationFrame(f);else el.textContent=(el.dataset.pre||'')+to.toLocaleString('fr-FR')+(el.dataset.suf||'')})(t0)})},{threshold:.6});
$$('[data-count]').forEach(function(e){co.observe(e)});
if(hero){hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();hero.style.setProperty('--mx',(e.clientX-r.left)+'px');hero.style.setProperty('--my',(e.clientY-r.top)+'px');var l=$('.big-logo');if(l&&!RM){l.style.setProperty('--ry',((e.clientX/innerWidth-.5)*24)+'deg');l.style.setProperty('--rx',(-(e.clientY/innerHeight-.5)*24)+'deg')}})}
$$('.mem figure').forEach(function(c){if(RM)return;c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.transform='rotateY('+((e.clientX-r.left)/r.width-.5)*14+'deg) rotateX('+(-((e.clientY-r.top)/r.height-.5))*14+'deg)'});c.addEventListener('pointerleave',function(){c.style.transform=''})});
var lb=document.createElement('div');lb.id='lb';lb.innerHTML='<img alt="">';document.body.appendChild(lb);
$$('.gal img').forEach(function(i){i.addEventListener('click',function(){$('img',lb).src=i.src;lb.classList.add('on')})});
lb.addEventListener('click',function(){lb.classList.remove('on')});addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});
document.addEventListener('click',function(e){var a=e.target.closest('a[href$=".html"]');if(a&&!a.target&&!e.metaKey&&!e.ctrlKey){e.preventDefault();document.body.classList.add('out');setTimeout(function(){location.href=a.href},320)}});
addEventListener('pageshow',function(){document.body.classList.remove('out')});
var f=$('#f');if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);location.href='mailto:bassdu28@gmail.com?subject='+encodeURIComponent('Don Batau')+'&body='+encodeURIComponent('Bonjour,\n\nJe souhaite faire un don'+(d.get('a')?' de '+d.get('a')+' €':'')+' pour : '+d.get('c')+'\n\n'+d.get('m')+'\n\n'+d.get('n')+' ('+d.get('e')+')')});
$$('video[data-pro]').forEach(function(v){var p=v.parentNode,d=document.createElement('div');d.className='vc';
 var s=document.createElement('button');s.type='button';s.textContent='Activer le son';
 s.addEventListener('click',function(){v.muted=!v.muted;if(!v.muted){v.currentTime=0;v.play()}s.textContent=v.muted?'Activer le son':'Couper le son'});
 var f=document.createElement('button');f.type='button';f.textContent='Plein écran';
 f.addEventListener('click',function(){var r=v.requestFullscreen||v.webkitRequestFullscreen||v.webkitEnterFullscreen;if(r)r.call(v)});
 d.appendChild(s);d.appendChild(f);p.appendChild(d)});
})();
