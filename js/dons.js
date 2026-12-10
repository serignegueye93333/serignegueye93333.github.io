(function(){
var B=window.BATAU||{},C=B.cagnottes||{},A=B.actions||[];
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var eur=function(n){return Math.round(n).toLocaleString('fr-FR')+' €'};
var ST={termine:'Terminé',encours:'En cours',avenir:'À venir'};
function don(id){return B.lienDon||('don.html?projet='+id)}
function pot(id){var p=C[id],o=p.o,c=p.c,h='<div class="pot rv'+(p.tot?' tot':'')+'"><h3>'+p.t+'</h3><p>'+p.u+'</p>';
 if(p.tot&&c==null){var s=0,y=0;Object.keys(C).forEach(function(x){if(C[x].p===p.p&&!C[x].tot&&C[x].c!=null){s+=C[x].c;y=1}});if(y)c=s}
 if(o!=null&&c!=null){h+='<div class="bar"><i style="--v:'+Math.min(100,c/o*100)+'%"></i></div><div class="pn"><span><b>'+eur(c)+'</b>récoltés</span><span><b>'+eur(Math.max(0,o-c))+'</b>restent à trouver</span><span><b>'+eur(o)+'</b>objectif</span></div>'}
 else if(o!=null)h+='<div class="pn"><span><b>'+eur(o)+'</b>objectif</span></div>';
 else h+='<p class="mute">Objectif fixé chaque année par les membres lors des rassemblements généraux.</p>';
 return h+'<a class="btn f" href="'+don(id)+'">Faire un don</a></div>'}
$$('[data-pots]').forEach(function(el){var k=el.dataset.pots;el.innerHTML=Object.keys(C).filter(function(i){return k==='all'||C[i].p===k}).map(pot).join('')});
function fg(src,l){return '<figure class="fig rv"><img src="assets/img/'+src+'.jpg" alt="'+l+'"><span class="lb">'+l+'</span></figure>'}
function act(a){var ph='';
 if(a.avant){ph=a.avant.slice(0,1).map(function(s){return fg(s,'Avant')}).join('')+(a.apres&&a.apres.length?a.apres.slice(0,1).map(function(s){return fg(s,'Après')}).join(''):'<div class="ph0">Photo après travaux à venir</div>')}
 else ph=(a.photos||[]).slice(0,4).map(function(p){return fg(p[0],p[1])}).join('');
 var h='<article class="act"><div class="ph3">'+ph+'</div><div><span class="bd st-'+a.s+'">'+ST[a.s]+'</span><h3>'+a.t+'</h3><p class="mute">'+a.desc+'</p><dl>';
 [['Date',a.d],['Campagne',a.camp],['Récolté',a.c!=null?eur(a.c):''],['Budget utilisé',a.b!=null?eur(a.b):''],['À quoi l’argent a servi',a.usage&&a.usage.length?a.usage.join(', '):''],['Résultat',a.res]].forEach(function(r){if(r[1])h+='<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'});
 return h+'</dl><a class="link" href="'+a.page+'.html">Voir le projet</a></div></article>'}
var L=$('#actions-list');
if(L){var h='';['termine','encours','avenir'].forEach(function(s){var it=A.filter(function(a){return a.s===s});if(it.length)h+='<h2 class="grp rv">'+ST[s]+'</h2>'+it.map(act).join('')});L.innerHTML=h;
 $$('[data-sum]').forEach(function(e){e.querySelector('strong').dataset.count=A.filter(function(a){return a.s===e.dataset.sum}).length})}
var T=$('#teaser');
if(T){var o={termine:0,encours:1,avenir:2};T.innerHTML=A.slice().sort(function(a,b){return o[a.s]-o[b.s]}).slice(0,3).map(function(a){var im=(a.photos&&a.photos[0][0])||(a.avant&&a.avant[0]);return '<a class="tc rv" href="dons-en-action.html"><img src="assets/img/'+im+'.jpg" alt=""><span class="bd st-'+a.s+'">'+ST[a.s]+'</span><h3>'+a.t+'</h3></a>'}).join('')}
$$('[data-maj]').forEach(function(e){if(B.maj)e.textContent='Chiffres mis à jour le '+B.maj;else e.style.display='none'});
var sel=$('#f select[name=c]');
if(sel){sel.innerHTML='<option>Là où c’est le plus utile</option>'+Object.keys(C).map(function(i){return '<option data-id="'+i+'">'+C[i].t+'</option>'}).join('');
 var q=new URLSearchParams(location.search).get('projet');if(q&&C[q])sel.value=C[q].t;
 $$('[data-amt]').forEach(function(b){b.addEventListener('click',function(){$('#f [name=a]').value=b.dataset.amt;$$('[data-amt]').forEach(function(x){x.classList.toggle('on',x===b)});$('#f').scrollIntoView({behavior:'smooth',block:'center'})})})}
$$('[data-recu]').forEach(function(e){e.textContent=B.recuFiscal||'Nous vous le confirmons par e-mail avant votre don : écrivez-nous via le formulaire ci-dessous.'});
$$('[data-pay]').forEach(function(e){if(B.lienDon)e.innerHTML='Vous pouvez donner en ligne : <a class="link" href="'+B.lienDon+'" target="_blank" rel="noopener">accéder au formulaire de don</a>.'});
})();
