const $=q=>document.querySelector(q),dialog=$('#modal'),panel=$('#panel');
let en=false;
const t=(f,e)=>en?e:f;
const cv=location.protocol==='file:'?pdf:'./CV_Fode_Kone.pdf';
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
const goTo=id=>{dialog.close();document.getElementById(id).scrollIntoView()};
function commands(){
 show(t('Accès rapide','Quick access')+'  /  Ctrl K');
 const options=[...cards.map((a,i)=>[a[0],()=>openApp(i),t(a[3],a[4])]),['SQL',()=>openApp(6),t('Atelier interactif','Interactive lab')],['/match',matchOffer,t('Comparer une offre','Match a job')],['/cv',recruiter,t('Mode recruteur','Recruiter view')],['/contact',()=>goTo('contact'),'E-mail'],['/github',()=>goTo('projects'),'Code'],['/bio',()=>goTo('about'),t('Parcours','Experience')]];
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
$('#recruit').onclick=recruiter;$('#match').onclick=matchOffer;
document.querySelectorAll('.cv').forEach(x=>x.href=cv);
document.querySelectorAll('[data-en]').forEach(x=>x.dataset.fr=x.textContent);
const labelMotion=sculpture();
function render(){
 document.documentElement.lang=en?'en':'fr';$('#lang').textContent=en?'FR':'EN';$('#lang').ariaLabel=t('Switch to English','Passer en français');$('#exit').ariaLabel=t('Fermer','Close');
 document.querySelectorAll('[data-en]').forEach(x=>x.textContent=x.dataset[en?'en':'fr']);
 $('#launcher').ariaLabel=t('Accès rapide','Quick access');labelMotion();fillGallery()
}
$('#lang').onclick=()=>{en=!en;render()};render();
