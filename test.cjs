const {chromium}=require('playwright'),fs=require('fs'),{pathToFileURL}=require('url'),assert=require('node:assert/strict'),path=require('path'),http=require('http');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']});
 const server=http.createServer((req,res)=>{
  const cv=req.url==='/CV_Fode_Kone.pdf';
  if(!cv && req.url!=='/'){res.writeHead(404);res.end();return}
  res.setHeader('content-type',cv?'application/pdf':'text/html; charset=utf-8');
  res.end(fs.readFileSync(path.join(__dirname,cv?'CV_Fode_Kone.pdf':'index.html')))
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const errors=[];
 try{
 for(const width of [1440,390,320,768,1024]){
 const p=await browser.newPage({viewport:{width,height:850},reducedMotion:width===1024?'no-preference':'reduce'});
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7500);
 await p.goto(width===390?pathToFileURL(path.join(__dirname,'index.html')).href:'http://127.0.0.1:'+server.address().port+'/');
 const click=s=>p.locator(s).first().click(),fit=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
 const download=async s=>{const wait=p.waitForEvent('download');await click(s);return fs.readFileSync(await(await wait).path())};
 await fit();assert.equal(await p.locator('.card:visible').count(),6);
 await click('#expand');await click('[data-shape="1"]');await click('[data-shape="2"]');
 await p.locator('#hue').fill('140');await p.locator('#zoom').fill('110');
 if(width===1440)assert.ok((await download('#png')).length>5000);
 await click('#leave');await click('#recruit');assert.equal(await p.locator('#panel .jump').count(),6);
 await click('#rank');await p.fill('#offer','Besoin de Python, SQL, ETL');assert.equal(await p.locator('.jump b').first().textContent(),'DataFlow');
 await click('.jump');await click('#exit');
 for(const f of ['ml','dev','data','all']){await click('[data-filter='+f+']');assert.equal(await p.locator('.card:visible').count(),f==='all'?6:2)}
 const fr=p.frameLocator('iframe');
 if(width===1440||width===390){
 assert.deepEqual(await download('.cv'),fs.readFileSync(path.join(__dirname,'CV_Fode_Kone.pdf')));
 for(let i=0;i<6;i++){
 await click('[data-info="'+i+'"]');await click('#panel [data-app]');
 await fr.locator('button').first().waitFor({state:'attached'});assert.ok((await fr.locator('body').innerText()).length>100);
 if(i===0){await fr.locator('#compare').click();await fr.locator('#insight').waitFor()}
 if(i===1){
 for(const [k,team] of ['Réseau','Facturation','Comptes et accès','Matériel','Revue manuelle'].entries()){
 await fr.locator('#samples button').nth(k).click();assert.equal(await fr.locator('#winner').innerText(),team)}
 await fr.locator('#msg').fill('tablette tactile modèle cassure');await fr.locator('select').selectOption('3');await fr.locator('#learn').click();assert.equal(await fr.locator('#winner').innerText(),'Matériel');
 await fr.locator('#reset').click();assert.equal(await fr.locator('#winner').innerText(),'Revue manuelle')
 }
 await click('#exit');await fit();
 }
 for(const film of await p.locator('[data-video]').all()){await film.click();await p.waitForFunction(()=>document.querySelector('video').readyState>=2);await click('#exit')}
 }
 await p.keyboard.press('Control+k');await p.fill('#cmd','ticket');await p.keyboard.press('Enter');await fr.locator('#msg').waitFor();await click('#exit');
 await click('#lang');await fit();await click('#lab [data-app]');await fr.locator('textarea').first().waitFor();await click('#exit');await p.close();console.log(width,'ok');
 }
 assert.deepEqual(errors,[]);
 }finally{server.close();await browser.close()}
})().catch(e=>{console.error(e.stack.slice(0,800));process.exitCode=1})
