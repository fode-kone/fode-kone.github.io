const $=q=>document.querySelector(q),dialog=$('#modal'),panel=$('#panel');
let en=false;try{en=sessionStorage.getItem('fk-language')==='en'}catch{}
const t=(f,e)=>en?e:f;
const cv='./CV_Fode_Kone.pdf';
const resume=()=>'<a class="btn" href="'+cv+'" download="CV_Fode_Kone.pdf">'+t('Mon CV','Résumé (FR)')+' ↓</a>';
function show(title,big=false){
 dialog.classList.toggle('full',big);$('#heading').textContent=title;
 $('#options').replaceChildren();panel.replaceChildren();
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;$('#exit').focus({preventScroll:true});
}
$('#exit').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog&&e.target.getBoundingClientRect){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
dialog.onclose=()=>{if(!dialog.open){panel.replaceChildren();$('#options').replaceChildren()}};
function recruiter(){
 show(t('Mode recruteur','Recruiter view'));
 panel.innerHTML='<section class="quick"><span class="over">Toulouse · Data / IA / SQL</span><h2>Fodé Koné</h2><p>'+t('En troisième année de BUT Informatique, je cherche un stage de 12 semaines à partir d’avril 2027, puis une alternance en master MIAGE dès septembre 2027.','Third-year computer science student looking for a 12-week internship in April 2027 and a MIAGE apprenticeship in September 2027.')+'</p><p>'+t('Chez IT World, j’ai relié une boutique PHP et MySQL à Icecat pour importer le catalogue et à Groq pour générer des descriptions. J’ai déployé le site sous Linux.','At IT World, I connected a PHP and MySQL shop to Icecat for catalog imports and Groq for product descriptions, then deployed it on Linux.')+'</p><div class="actions">'+resume()+'<a href="mailto:fodek673@gmail.com">fodek673@gmail.com ↗</a></div><button class="matchLink" id="rank">'+t('Quels projets correspondent à mon offre ?','Which projects match my role?')+' →</button>'+linksFor([0,1,2,3,4,5])+'</section>';
 $('#rank').onclick=matchOffer;
}
const norms=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const terms=[
 ['python|py','ml|machine learning|ia|ai|data science|intelligence artificielle','scikit learn|sklearn','maintenance|aeronautique|aviation|moteur','regression|prediction|predictive','webgl|3d','javascript|js'],
 ['ia|ai|intelligence artificielle|ml|machine learning','nlp|texte|text|langage','classification|bayes','support|ticket|tickets|helpdesk','javascript|js'],
 ['python|py','sql|sqlite|base de donnees|bases de donnees|database','etl|pipeline|data engineering','qualite|quality|doublons|nettoyage|csv','javascript|js'],
 ['reseau|reseaux|network|networking','supervision|monitoring|alertes','incident|incidents|infrastructure','javascript|js','svg','tests|playwright'],
 ['api|http|backend|back end','python|py','sql|sqlite|base de donnees|bases de donnees|database','recrutement|rh|recruiting','web|full stack|fullstack','javascript|js'],
 ['bi|decisionnel|business intelligence','ventes|stocks|stock|retail|sales','prevision|forecast|forecasting','dashboard|tableau de bord|tableaux de bord','visualisation|dataviz|svg','javascript|js']
];
function rank(text){
 let str=' '+norms(text)+' ';
 return terms.map((list,i)=>({i,hits:list.map(group=>group.split('|').find(s=>str.includes(' '+s+' '))).filter(Boolean)})).filter(r=>r.hits.length).sort((a,b)=>b.hits.length-a.hits.length)
}
function matchOffer(){
 show(t('Recherche par compétences','Find relevant projects'));
 panel.innerHTML='<section class="quick"><h2>'+t('Votre offre, mes projets.','Your opening, my work.')+'</h2><p>'+t('Collez une offre ou indiquez des compétences. Les mots-clés sont comparés dans ce navigateur, sans envoi ni sauvegarde.','Paste a job description or skills. Keywords are matched in this browser without sending or storing your text.')+'</p><textarea maxlength="12000" id="offer" aria-label="'+t('Offre','Job description')+'" placeholder="Python, SQL, ETL…"></textarea><div class="samples">'+['Python, SQL, ETL','IA, NLP, classification','JavaScript, API, web'].map(s=>'<button>'+s+'</button>').join('')+'</div><div id="results" aria-live="polite"></div></section>';
 const el=$('#offer');el.oninput=()=>{
 const items=rank(el.value);$('#results').innerHTML=items.map(r=>'<button class="jump" data-info="'+r.i+'"><b>'+cards[r.i][0]+'</b>'+r.hits.join(' · ')+goIcon+'</button>').join('')||(el.value.trim()?'<p>'+t('Aucun mot-clé reconnu. Essayez un exemple.','No keywords found. Try an example.')+'</p>':'');
 };
 document.querySelectorAll('.samples button').forEach(b=>b.onclick=()=>{el.value=b.textContent;el.oninput()});el.focus();
}
const goTo=id=>{dialog.close();location.href=id};
function commands(){
 show(t('Accès rapide','Quick access')+'  /  Ctrl K');
 const options=[...cards.map((a,i)=>[a[0],()=>openApp(i),t(a[3],a[4])]),['SQL',()=>openApp(6),t('Atelier interactif','Interactive lab')],['/match',matchOffer,t('Comparer une offre','Match a job')],['/cv',recruiter,t('Mode recruteur','Recruiter view')],['/contact',()=>goTo('contact.html'),'E-mail'],['/github',()=>goTo('https://github.com/fode-kone'),'Code'],['/bio',()=>goTo('histoire.html'),t('Parcours','Experience')]];
 panel.innerHTML='<section class="quick"><input id="cmd" type="search" autocomplete="off" aria-label="'+t('Rechercher','Search')+'" placeholder="'+t('Rechercher un outil ou taper / pour les commandes','Find a tool or type / for commands')+'"><div id="commands"></div></section>';
 const el=$('#cmd');let subset,pos;
 function update(){const q=el.value.trim().toLowerCase();subset=options.filter(([key,fn,hint])=>(key+' '+hint).toLowerCase().includes(q));pos=0;paint()}
 function paint(){
 $('#commands').innerHTML=subset.map(([key,fn,hint],i)=>'<button class="jump '+(i===pos?'selected':'')+'"><b>'+key+'</b>'+hint+goIcon+'</button>').join('')||'<p>'+t('Aucun résultat','No match')+'</p>';
 document.querySelectorAll('#commands button').forEach((b,i)=>b.onclick=subset[i][1]);
 }
 el.oninput=update;el.onkeydown=e=>{
 if(!subset.length)return;
 if(e.key==='Enter'){e.preventDefault();subset[pos][1]()}
 if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();pos=(pos+(e.key==='ArrowDown'?1:-1)+subset.length)%subset.length;paint();$('#commands .selected').scrollIntoView({block:'nearest'})}
 };update();el.focus()
}
$('#launcher').onclick=commands;
document.onkeydown=e=>{if($('#studio').open)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();commands()}};
$('#recruit').onclick=recruiter;if($('#match'))$('#match').onclick=matchOffer;
document.querySelectorAll('.cv').forEach(x=>x.href=cv);
document.querySelectorAll('[data-en]').forEach(x=>x.dataset.fr=x.textContent);
const labelMotion=$('#sculpt')?sculpture():()=>{};
function render(){
 document.documentElement.lang=en?'en':'fr';$('#lang').textContent=en?'FR':'EN';$('#lang').ariaLabel=t('Switch to English','Passer en français');$('#exit').ariaLabel=t('Fermer','Close');
 document.querySelectorAll('[data-en]').forEach(x=>x.textContent=x.dataset[en?'en':'fr']);
 $('#launcher').ariaLabel=t('Accès rapide','Quick access');labelMotion();fillGallery();updatePage()
}
if($('#clock')){
 const fmt=new Intl.DateTimeFormat('fr-FR',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Paris'});
 const tick=()=>$('#clock').textContent=fmt.format(new Date());tick();setInterval(tick,15000)
}
let cx=5,cy=3;
function moveShip(dir){
 const [dx,dy]={Left:[-1,0],Right:[1,0],Up:[0,-1],Down:[0,1]}[dir];
 const newX=Math.max(0,Math.min(10,cx+dx)),newY=Math.max(0,Math.min(6,cy+dy));
 const stop=cx===newX&&cy===newY;
 cx=newX;cy=newY;
 $('.field svg').style.left=((cx+.5)/11*100)+'%';
 $('.field svg').style.top=((cy+.5)/7*100)+'%';
 $('#xy').textContent='x = '+cx+' · y = '+cy;
 $('#step').textContent=stop?t('Bord atteint','Edge reached'):'Arrow'+dir+' → '+(dx?'x':'y')+((dx||dy)>0?' += 1;':' -= 1;');
}
document.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>moveShip(b.dataset.dir));
document.addEventListener('keydown',e=>{
 if(!$('.scene1:not([hidden])')||dialog.open||e.altKey||e.metaKey||e.ctrlKey||!/^Arrow(Left|Right|Up|Down)$/.test(e.key))return;
 const r=$('.field').getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
 e.preventDefault();moveShip(e.key.slice(5));
});
function switchScene(i){
 document.querySelectorAll('.scene').forEach((el,k)=>el.hidden=i!==k);
 document.querySelectorAll('[data-scene]').forEach((el,k)=>el.setAttribute('aria-pressed',String(i===k)));
}
document.querySelectorAll('[data-scene]').forEach(b=>b.onclick=()=>switchScene(+b.dataset.scene));
const menu=$('#menu');
function toggleMenu(open){
 menu.setAttribute('aria-expanded',String(open));$('#nav').classList.toggle('open',open)
}
menu.onclick=()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('header'))toggleMenu(false)});
if($('#copy'))$('#copy').onclick=async()=>{
 const txt=$('.address').textContent;
 try{await navigator.clipboard.writeText(txt);$('#feedback').textContent=t('Adresse copiée','Copied')}
 catch{const range=document.createRange();range.selectNodeContents($('.address'));const selection=getSelection();selection.removeAllRanges();selection.addRange(range);$('#feedback').textContent=t('Adresse sélectionnée, utilisez Copier','Selected, use Copy')}
};
function volume(){
 const inputs=Array.from(document.querySelectorAll('.log input'));
 const valid=inputs.every(x=>x.value!==''&&x.validity.valid);
 const v=inputs.reduce((s,x,i)=>i%2?s+x.valueAsNumber*inputs[i-1].valueAsNumber:s,0);
 const fmt=x=>Number(x.toFixed(2)).toLocaleString(en?'en-US':'fr-FR')+' kg';
 $('#volume').textContent=valid?fmt(v):'—';
 $('#change').textContent=valid?(v>1560?'+':'')+fmt(v-1560):t('Vérifiez les valeurs','Check values');
 document.querySelectorAll('.compare i').forEach((el,k)=>el.style.width=(valid?100*(k?v:1560)/Math.max(v,1560):0)+'%')
}
if($('#series')){
 $('.log').oninput=volume;
 $('#clear').onclick=()=>{document.querySelectorAll('.log input').forEach(x=>x.value=x.defaultValue);volume()}
}
document.querySelectorAll('[data-art]').forEach(a=>a.innerHTML=artwork(+a.dataset.art));
function updatePage(){
 if($('#series'))volume();
 if($('.casestudy')){
 const i=+$('.casestudy').dataset.case,j=cards[i][1],f=facts[i];
 $('#repo').innerHTML=external(source(i),'GitHub');
 $('#metric').innerHTML='<b>'+t(f[0],englishMetric[i])+'</b><p class="copy">'+t(f[1],f[2])+'</p><small>'+f[3]+'</small>';
 $('#watch').innerHTML=j===6?'':'<button class="under" data-video="'+j+'">▷ '+t('Voir la vidéo','Play video (FR)')+'</button>';
 }
}
if(document.body.dataset.page==='index'){
 if(location.hash==='#declic')switchScene(1);
 const legacy={'#projects':'projets.html','#lab':'laboratoire.html','#about':'histoire.html','#contact':'contact.html'};
 if(Object.hasOwn(legacy,location.hash))location.replace(legacy[location.hash])
}

$('#lang').onclick=()=>{en=!en;try{sessionStorage.setItem('fk-language',en?'en':'fr')}catch{}render()};render();
