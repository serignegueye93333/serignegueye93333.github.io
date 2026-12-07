(function(){
var h=document.querySelector('.nav'),b=document.querySelector('.burger'),n=document.querySelector('nav');
function sc(){h.classList.toggle('solid',scrollY>40||!document.querySelector('.hero'))}
sc();addEventListener('scroll',sc,{passive:true});
if(b)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
// simple 3D: pointer tilt on the logo badge
var bd=document.querySelector('.badge');
if(bd&&matchMedia('(hover:hover)').matches){addEventListener('pointermove',function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;bd.style.transform='perspective(700px) rotateY('+x*22+'deg) rotateX('+(-y*22)+'deg)'})}
// parallax on hero image
var bg=document.querySelector('.hero .bg');
if(bg)addEventListener('scroll',function(){if(scrollY<innerHeight)bg.style.transform='translateY('+scrollY*.25+'px)'},{passive:true});
var f=document.getElementById('f');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);location.href='mailto:bassdu28@gmail.com?subject='+encodeURIComponent('Parrainage Batau')+'&body='+encodeURIComponent('Bonjour,\n\nJe souhaite parrainer : '+d.get('c')+'\n\n'+d.get('m')+'\n\n'+d.get('n')+' ('+d.get('e')+')')});
})();
