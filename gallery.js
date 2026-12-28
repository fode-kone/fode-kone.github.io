// Two columns, three rows, cropped inside the edge of each photograph.
function artwork(i){
 const x=i%2?99.65:.35,y=[.9,48,98.8][Math.floor(i/2)];
 return '<span class="object" style="--x:'+x+'%;--y:'+y+'%"></span>';
}
const cards=[
 ['AeroPredict',0,'ml','IA prédictive','Predictive ML','Repérez les moteurs à surveiller. Déplacez le seuil d’alerte et comparez les erreurs de trois modèles.','Adjust the alert threshold and compare errors across three models for simulated engines.'],
 ['TicketLens',6,'ml','IA · Texte','AI · Text','Écrivez un ticket de support, observez les mots décisifs et corrigez le modèle en direct.','Write a support request in French, inspect the key words and teach the model by correcting it.'],
 ['DataFlow',1,'data','Pipeline ETL','ETL pipeline','Nettoyez un fichier de commandes, isolez les doublons et exportez les ventes valides.','Clean order data, isolate duplicates and export valid sales.'],
 ['NetGuard',2,'dev','Réseaux','Networks','Rejouez une panne, suivez sa propagation sur la carte et identifiez les équipements touchés.','Replay an outage, follow it across a network map and inspect the affected devices.'],
 ['TalentMatch',3,'dev','Application web','Web app','Comparez vos compétences à cinq offres et suivez chaque candidature jusqu’à l’entretien.','Compare your skills against five openings and track your applications through interviews.'],
 ['Commerce360',4,'data','Décisionnel','Analytics','Comparez les marges de trois magasins et identifiez les produits à commander cette semaine.','Compare margins across three shops and see what needs restocking this week.']
];
const facts=[
 ['22,22 cycles','Erreur absolue moyenne de la forêt aléatoire sur les 100 moteurs de test simulés de NASA C-MAPSS FD001. Les résultats sont précalculés. Modèle pédagogique sans validation aéronautique.','Random forest mean absolute error across 100 simulated test engines in NASA C-MAPSS FD001. Precomputed educational results, no aviation validation.','Python · scikit-learn · WebGL'],
 ['48 tickets','Corpus fictif en français, réparti entre quatre équipes. Un classifieur bayésien naïf calcule des scores locaux. Les corrections disparaissent à la fermeture.','Fictional French messages across four teams. A naive Bayes classifier calculates local scores. Corrections last for this session only.','JavaScript · NLP · Naive Bayes'],
 ['102 / 120','Sur le fichier de test, 30 lignes sont corrigées et 18 sont isolées. Le dépôt inclut le traitement Python et la base SQLite.','The sample file has 30 corrected rows and 18 rejected records. The repository includes Python processing and a SQLite database.','Python · SQLite · JavaScript'],
 ['279 observations','Neuf équipements simulés sur trente minutes. La démonstration ne contacte aucun réseau réel.','Nine simulated devices over thirty minutes. The demo never probes a real network.','JavaScript · SVG · Playwright'],
 ['5 offres','Le score mesure les compétences communes. Les modifications sont temporaires ici. La version serveur du dépôt propose une API locale et la persistance.','Skills overlap determines the score. This preview is temporary. The server edition adds persistence through a local API.','Python · SQLite · JavaScript'],
 ['12 références','Ventes synthétiques. Comparez une prévision à sept jours aux ventes observées et modifiez la couverture des stocks.','Synthetic sales. Compare a seven-day forecast to observed sales and vary stock coverage.','JavaScript · SVG · Forecasting']
];
const englishMetric=['22.22 cycles','48 tickets','102 / 120','279 observations','5 jobs','12 products'];
const source=i=>'https://github.com/fode-kone/'+(i===1?'fode-kone.github.io/blob/main/ticket.html':cards[i][0]);
const external=(url,title)=>'<a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>';
const goIcon='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>';
const media=['AeroPredict','DataFlow','NetGuard','TalentMatch','Commerce360'].map(n=>'media/'+n);
const data=[...media.map(x=>x+'.html'),'atelier.html','ticket.html'],photos=media.map(x=>x+'.jpg'),movies=media.map(x=>x+'.mp4');
let filter='all';
function fillGallery(){
 const g=$('#grid');if(!g)return;
 g.innerHTML=cards.map(([name,j,type,f,e,d,de],i)=>'<article class="card c'+i+'" data-type="'+type+'"><a class="launch" href="'+name.toLowerCase()+'.html"><span class="art">'+artwork(i)+'<span class="tag">'+t(f,e)+'</span></span><span class="title">'+name+'<span class="launchIcon">'+goIcon+'</span></span></a><p>'+t(d,de)+'</p><div class="tools"><button data-app="'+i+'">'+t('Essayer','Launch')+' ↗</button><a href="'+name.toLowerCase()+'.html">'+t('Étude de cas','Case study')+'</a>'+(j!==6?'<button data-video="'+j+'">▷ '+t('Vidéo','Video')+'</button>':'')+external(source(i),'Code')+'</div></article>').join('');
 applyFilter(filter);
}
function applyFilter(type){
 filter=type;
 document.querySelectorAll('[data-type]').forEach(x=>x.hidden=type!=='all'&&type!==x.dataset.type);
 document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.filter===type));
 $('#total').textContent='0'+document.querySelectorAll('.card:not([hidden])').length;
}
function info(i){
 const a=cards[i],j=a[1],f=facts[i];show(a[0],false);
 panel.innerHTML='<section class="quick">'+(j===6?'':'<img class="preview" alt="'+a[0]+'" src="'+photos[j]+'">')+'<span class="over">'+f[3]+'</span><h2>'+t(f[0],englishMetric[i])+'</h2><p>'+t(f[1],f[2])+'</p><div class="actions"><button class="btn" data-app="'+i+'">'+t('Essayer','Try')+' '+a[0]+'</button>'+external(source(i),'GitHub')+'</div></section>';
}
const linksFor=ids=>ids.map(i=>'<button class="jump" data-app="'+i+'"><b>'+cards[i][0]+'</b> '+t(cards[i][3],cards[i][4])+goIcon+'</button>').join('');
function openApp(i){
 const j=i===6?5:cards[i][1],name=i===6?t('Atelier SQL','SQL lab'):cards[i][0];
 show(name+(en&&i!==6?' · FR':''),true);
 const f=document.createElement('iframe');f.title=name;
 f.setAttribute('sandbox','allow-scripts allow-downloads allow-modals allow-forms allow-popups allow-popups-to-escape-sandbox');
 f.onload=()=>{if(j===5)f.contentWindow.postMessage({lang:en?'en':'fr'},'*')};
 f.src=data[j];panel.append(f);
 const a=document.createElement('a');a.textContent=t('Télécharger ↓','Download ↓');a.download=name+'.html';a.href=data[j];$('#options').append(a);
}
function film(j){
 show(cards.find(x=>x[1]===j)[0]+' · '+t('Vidéo','Video')+' (FR)',true);
 const v=document.createElement('video');v.src=movies[j];v.controls=true;v.playsInline=true;v.autoplay=true;panel.append(v);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if('app' in d)openApp(+d.app);
 if('video'in d)film(+d.video);
 if('info'in d)info(+d.info);
 if('filter'in d)applyFilter(d.filter);
});
