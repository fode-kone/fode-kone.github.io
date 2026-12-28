const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict'),path=require('path'),http=require('http');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']});
 const types={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css',jpg:'image/jpeg',webp:'image/webp',pdf:'application/pdf',mp4:'video/mp4'};
 const server=http.createServer((req,res)=>{
  const name=req.url.split('?')[0].slice(1)||'index.html';
  if(!/^(media\/)?[a-zA-Z0-9_-]+\.(html|pdf|js|css|mp4|jpg|webp)$/.test(name)||!fs.existsSync(path.join(__dirname,name))){res.writeHead(404);res.end();return}
  res.setHeader('content-type',types[name.split('.').pop()]);res.end(fs.readFileSync(path.join(__dirname,name)))
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const errors=[];
 try{
 const widths=[1440,390,320,768,1024];
 const test=async width=>{
 const url='http://127.0.0.1:'+server.address().port+'/';
 const p=await browser.newPage({viewport:{width,height:900},reducedMotion:width===1024?'no-preference':'reduce'});
 p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});p.setDefaultTimeout(5200);
 const click=s=>p.locator(s).first().click(),fit=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width,p.url()+' width '+width);
 const shot=async n=>{if(process.env.SHOTS&&[1440,390].includes(width))await p.screenshot({path:process.env.SHOTS+'/'+n+width+'.png'})};
 const download=async s=>{const wait=p.waitForEvent('download');await click(s);return fs.readFileSync(await(await wait).path())};
 await p.goto(url);await fit();await shot('start');
 await click('#freeze');await p.locator('#arcade').focus();await p.keyboard.press('ArrowRight');assert.equal(await p.locator('#arcade').getAttribute('data-x'),'192');
 for(const [x,y] of [[74,147],[182,58],[292,138]]){
 const rect=await p.locator('#arcade').boundingBox();await p.mouse.click(rect.x+x*rect.width/360,rect.y+y*rect.height/264)}
 await p.locator('#restart').waitFor();assert.equal(await p.locator('#win').getAttribute('href'),'aeropredict.html');await click('#restart');assert.equal(await p.locator('#score').innerText(),'0/3');
 await click('.dock .ask');await p.fill('#question','alternance');await p.keyboard.press('Enter');assert.match(await p.locator('#answer').innerText(),/MIAGE/);await click('#exit');
 if(width===1440||width===390)assert.deepEqual(await download('.cv'),fs.readFileSync(path.join(__dirname,'CV_Fode_Kone.pdf')));
 await click('.author');await p.waitForURL('**/histoire.html');await fit();await shot('story');
 await click('header .primary');await p.waitForURL('**/contact.html');await fit();await shot('contact');assert.equal(await p.locator('a[href^="mailto:"]').count(),4);
 if(width<=960)await click('#menu');await click('nav a[href="projets.html"]');await p.waitForURL('**/projets.html');await fit();await shot('apps');
 assert.equal(await p.locator('.card:visible').count(),6);
 for(const f of ['ml','dev','data','all']){await click('[data-filter='+f+']');assert.equal(await p.locator('.card:visible').count(),f==='all'?6:2)}
 const fr=p.frameLocator('iframe');
 const urls=await p.locator('.launch').evaluateAll(as=>as.map(a=>a.href));assert.equal(urls.length,6);
 for(const [i,destination] of urls.entries()){
 await p.goto(destination);await fit();
 if(i===2)await shot('case');
 if(width===1440||width===390){
 await click('.caselead [data-app]');
 await fr.locator('button').first().waitFor({state:'attached'});assert.ok((await fr.locator('body').innerText()).length>100);
 if(i===0){await fr.locator('#compare').click();await fr.locator('#insight').waitFor()}
 if(i===1){
 for(const [k,team] of ['Réseau','Facturation','Comptes et accès','Matériel','Revue manuelle'].entries()){
 await fr.locator('#samples button').nth(k).click();assert.equal(await fr.locator('#winner').innerText(),team)}
 await fr.locator('#msg').fill('tablette tactile modèle cassure');await fr.locator('select').selectOption('3');await fr.locator('#learn').click();assert.equal(await fr.locator('#winner').innerText(),'Matériel');
 await fr.locator('#reset').click();assert.equal(await fr.locator('#winner').innerText(),'Revue manuelle')
 }
 await click('#exit');await fit();
 if(i!==1){await p.locator('.projection video').evaluate(v=>v.play());await p.waitForFunction(()=>document.querySelector('.projection video').currentTime>0);await click('[data-video]');await p.waitForFunction(()=>document.querySelector('#panel video').readyState>=2);await click('#exit')}
 }}
 await p.keyboard.press('Control+k');await p.fill('#cmd','ticket');await p.keyboard.press('Enter');await fr.locator('#msg').waitFor();await click('#exit');
 await p.goto(url+'laboratoire.html');await fit();await shot('lab');
 assert.match(await p.locator('#change').innerText(),/60/);await p.locator('.log input').first().fill('62');assert.match(await p.locator('#change').innerText(),/80/);await click('#clear');
 await click('#expand');await click('[data-shape="1"]');await click('[data-shape="2"]');
 await p.locator('#hue').fill('140');await p.locator('#zoom').fill('110');
 if(width===1440)assert.ok((await download('#png')).length>5000);
 await click('#leave');
 await click('#lang');await fit();await click('.workshop button');await fr.locator('textarea').first().waitFor();await click('#exit');
 await p.goto(url+'index.html');assert.equal(await p.locator('html').getAttribute('lang'),'en');await fit();
 if(width>=381){await click('#recruit');assert.equal(await p.locator('#panel .jump').count(),6);
 await click('#rank');await p.fill('#offer','Python, SQL, ETL');assert.equal(await p.locator('.jump b').first().textContent(),'DataFlow');
 await click('.jump');await click('#exit')}
 await p.close();console.log(width,'ok');
 };
 for(const pair of [widths.slice(0,2),widths.slice(2)])await Promise.all(pair.map(test));
 assert.deepEqual(errors,[]);
 }finally{server.close();await browser.close()}
})().catch(e=>{console.error(e.stack.slice(0,800));process.exitCode=1})
