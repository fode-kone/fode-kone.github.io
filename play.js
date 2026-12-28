// A key changes two coordinates. The next frame redraws the ship.
function startArcade(canvas){
 const g=canvas.getContext('2d'),freeze=$('#freeze'),again=$('#restart'),score=$('#score');
 const pref=matchMedia('(prefers-reduced-motion: reduce)');
 const targets=[[74,147],[182,58],[292,138]];
 let x=180,y=209,found=new Set(),paused=pref.matches,visible=false,raf=0,clock=0,prev=0;
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.floor(x),Math.floor(y),w,h)};
 function sky(){
  const gradient=g.createLinearGradient(0,0,0,165);
  ['#090d27','#26214e','#97426d','#ff5933','#ffbd5b'].forEach((c,i)=>gradient.addColorStop(i/4,c));
  rect(0,0,360,166,gradient);
  for(let i=1;i<110;i++){
   const k=i%6===0?2:1;
   rect((i*73)%360,(i*i*11)%105,k,k,'#ffeeceac');
  }
  g.save();g.shadowColor='#ff6c14';g.shadowBlur=19;
  for(let j=-54;j<54;j+=2){
   if(j>0 && j%10<2+Math.floor(j/19)*2)continue;
   const w=Math.round(Math.sqrt(54**2-j*j));
   rect(180-w,119+j,w*2,2,j<0?'#ffe89a':'#ffb043');
  }
  g.restore();
  for(let i=0;i<3;i++){
   for(let j=0;j<360;j+=3){
    const h=(Math.abs(j-180)*.42+8)*(1+.22*Math.sin(j/9+i*3)+.19*Math.sin(j/19+i)+.09*Math.sin(j*4));
    const top=165-Math.round(h*(1-i*.25)/3)*3;
    rect(j,top,3,166-top,['#9c3952','#50244b','#191537'][i]);
    rect(j,top,3,2,['#ed7650','#c04a51','#71315f'][i]);
   }
  }
  rect(0,165,360,99,'#130f29');
  const fade=g.createLinearGradient(0,165,0,264);fade.addColorStop(0,'#ff6d47');fade.addColorStop(1,'#482243');
  g.strokeStyle=fade;g.beginPath();
  for(let i=-13;i<=13;i++){g.moveTo(180,165);g.lineTo(180+i*48,264)}g.stroke();
 }
 sky();const bg=document.createElement('canvas');bg.width=360;bg.height=264;bg.getContext('2d').drawImage(canvas,0,0);
 const sprite=['      w      ','      w      ','     www     ','     wrw     ','    wrrrw    ','  w wrrrw w  ','  wwwbwbwww  ',' wwbbwwwbbww ','wwbbwwwwwbbww','w  rr   rr  w','   yy   yy   '];
 function paint(){
  g.drawImage(bg,0,0);
  for(let j=0;j<11;j++){
   const p=((clock/1900+j/11)%1)**2;
   rect(0,165+99*p,360,1,'#d74868');
  }
  targets.forEach(([a,b],i)=>{
   if(found.has(i))return;
   g.save();g.translate(a,b);g.shadowColor='#ff742d';g.shadowBlur=14;g.fillStyle='#fffbab';
   const r=12+Math.sin(clock/300+i)*2;
   g.beginPath();for(let j=0;j<8;j++){
    const s=j%2?4:r;g.lineTo(s*Math.sin(j*Math.PI/4),s*Math.cos(j*Math.PI/4))
   }
   g.closePath();g.fill();g.restore();
  });
  const palette={w:'#fff4d8',b:'#608ba3',r:'#ff4f17',y:'#ffcb41'};
  [+1,-1].forEach(i=>rect(x+i*7-1,y+11,3,4+Math.floor(4+4*Math.sin(clock/45)),'#ff5721'));
  sprite.forEach((row,j)=>[...row].forEach((k,i)=>{if(k!==' ')rect(x-13+i*2,y-11+j*2,2,2,palette[k])}));
  g.font='bold 14px monospace';g.fillStyle='#fff4d8';g.fillText('FK–01',26,30);g.fillText(found.size+' / 3',283,30);
  if(found.size===3){
   rect(0,95,360,70,'#141025e6');g.textAlign='center';g.fillStyle='#fff4d8';g.font='bold 23px monospace';g.fillText(t('BIEN JOUÉ !','YOU DID IT!'),180,125);
   g.font='14px monospace';g.fillText(t('3 ÉTOILES SUR 3','3 OUT OF 3 STARS'),180,148);g.textAlign='start';
  }
 }
 function frame(now){
  if(now-prev>32){clock+=Math.min(50,now-prev);prev=now;paint()}
  raf=requestAnimationFrame(frame);
 }
 function sync(){
  cancelAnimationFrame(raf);paint();
  const won=found.size===3;
  $('#win').hidden=!won;$('#hint').hidden=won;freeze.hidden=won;again.hidden=!won;score.hidden=won;
  score.value=found.size+'/3';freeze.textContent=paused?'▶':'Ⅱ';freeze.setAttribute('aria-pressed',String(paused));
  canvas.dataset.x=x;
  if(!won&&visible&&!paused&&!document.hidden&&!dialog.open)raf=requestAnimationFrame(frame);
 }
 function move(a,b){
  if(found.size===3)return;
  x=Math.max(16,Math.min(344,Math.round(a)));y=Math.max(23,Math.min(237,Math.round(b)));
  targets.forEach(([u,v],i)=>{if(Math.hypot(x-u,y-v)<19)found.add(i)});
  sync();
 }
 const arrows={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowDown:[0,12],ArrowUp:[0,-12]};
 document.addEventListener('keydown',e=>{
  if(!Object.hasOwn(arrows,e.key)||!visible||dialog.open||e.altKey||e.ctrlKey||e.metaKey||found.size===3)return;
  if(e.target!==canvas&&!($('#declic').contains(e.target)||e.target===document.body&&($('#arcade').getBoundingClientRect().top>=0||e.key.match(/Left|Right/))))return;
  e.preventDefault();canvas.focus({preventScroll:true});const [a,b]=arrows[e.key];move(x+a,y+b);
 });
 function touch(e){
  const r=canvas.getBoundingClientRect();move((e.clientX-r.left)*360/r.width,(e.clientY-r.top)*264/r.height)
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);touch(e)};
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))touch(e)};
 again.onclick=()=>{found.clear();move(180,209);canvas.focus({preventScroll:true})};
 freeze.onclick=()=>{paused=!paused;sync()};
 pref.onchange=()=>{paused=pref.matches;sync()};
 document.addEventListener('visibilitychange',sync);
 new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']});
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas);
 sync();
}
if($('#arcade'))startArcade($('#arcade'));

function profile(){
 show(t('Questions sur mon parcours','About my background'));
 panel.innerHTML='<section class="quick"><p>'+t('Recherche locale dans mon profil par mots-clés.','Local keyword search across my profile.')+'</p><form id="qa"><input type="search" maxlength="160" id="question" aria-label="Question" placeholder="'+t('Ex. Quelle expérience en SQL ?','E.g. What SQL experience?')+'"><button class="primary" aria-label="OK">→</button></form><div class="samples"></div><div id="answer" aria-live="polite"></div></section>';
 const topics=[
  ['alternance|miage|apprentissage|septembre|apprenticeship|master', 'Alternance','Apprenticeship','Je vise un master MIAGE en alternance dès septembre 2027.','I’m aiming for a MIAGE master’s apprenticeship from September 2027.','contact'],
  ['stage|duree|dispo|disponible|disponibilite|semaines|quand|avril|internship|availability|when|dates|available|april','Stage','Internship','Je cherche un stage de 12 semaines à partir d’avril 2027, en data, IA ou développement logiciel.','I’m looking for a 12-week internship in data, AI or software starting April 2027.','contact'],
  ['experience|entreprise|php|groq|icecat|mysql|apache|linux|monde|it world|professionnel','Expérience','Experience','Chez IT World, j’ai connecté une boutique PHP et MySQL à Icecat et Groq avant de la déployer sous Linux avec Apache.','At IT World I integrated a PHP and MySQL shop with Icecat and Groq and deployed it on Linux with Apache.','histoire#itworld'],
  ['formation|etudes|ecole|iut|but|education|degree|oracle|toulouse|studies','Études','Studies','Je suis en troisième année de BUT Informatique à Toulouse, parcours gestion et exploitation des données.','I’m a third-year computer science student in Toulouse specializing in data management.','histoire#iut'],
  ['sport|muscu|fitness|passion|hobbies','Sport','Sport','Je fais de la musculation le soir. Dans le labo, on peut comparer deux séances fictives.','I lift weights in the evenings. Try comparing two sample workouts in the lab.','laboratoire#series'],
  ['email|mail|contact|joindre|contacter|reach','Contact','Contact','Vous pouvez m’écrire à fodek673@gmail.com.','Email me at fodek673@gmail.com.','contact']
 ];
 const field=$('#question'),answer=$('#answer');
 function respond(){
  const query=norms(field.value),hits=rank(query),topic=topics.find(a=>a[0].split('|').some(k=>(' '+query+' ').includes(' '+k+' ')));
  const exact=cards.findIndex(a=>query.includes(norms(a[0])));
  let ids=exact<0?hits.map(x=>x.i):[exact];
  answer.replaceChildren();
  if(topic){
   answer.innerHTML='<p>'+t(topic[3],topic[4])+'</p><a class="jump" href="'+topic[5].replace(/(#|$)/,'.html$1')+'">'+t(topic[1],topic[2])+goIcon+'</a>';
  }
  if(!ids.length&&!topic&&/projet|project|competence|skill|data/.test(query))ids=[0,1,2,3,4,5];
  if(ids.length)answer.insertAdjacentHTML('beforeend',ids.map(i=>'<a class="jump" href="'+cards[i][0].toLowerCase()+'.html"><b>'+cards[i][0]+'</b>'+facts[i][3]+goIcon+'</a>').join(''));
  if(!answer.childElementCount)answer.innerHTML='<p>'+t('Ce point n’est pas détaillé ici.','I haven’t covered this here.')+'</p><a href="contact.html">'+t('Me poser la question','Ask me directly')+' ↗</a>';
 }
 for(const word of [t('Stage','Internship'),t('Expérience','Experience'),'Python','SQL',t('Alternance','Apprenticeship')]){
  const b=document.createElement('button');b.textContent=word;b.onclick=()=>{field.value=word;respond()};$('#panel .samples').append(b)
 }
 $('#qa').onsubmit=e=>{e.preventDefault();respond()};field.focus();
}
document.addEventListener('click',e=>{if(e.target.closest('.ask'))profile()});
