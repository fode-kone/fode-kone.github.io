const {chromium}=require('playwright'),fs=require('fs'),{pathToFileURL}=require('url'),assert=require('node:assert/strict'),path=require('path');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']});
const errors=[];
try {
for(let width of [1440,390,320,768,1024]){
 const p=await browser.newPage({viewport:{width,height:width>900?870:844},reducedMotion:'reduce'});p.setDefaultTimeout(7500);
 p.on('pageerror',e=>{errors.push(e.message);console.log(String(e).slice(0,200))});
 await p.goto(pathToFileURL(path.join(__dirname,'index.html')).href);
 const shot=async label=>{if(process.env.SHOTS)await p.screenshot({path:'work/'+label+width+'.png'})};
 await shot('pf');
 const click=s=>p.locator(s).first().click();
 const fit=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
 await fit();await click('#recruit');await click('#fast');const fr=p.frameLocator('iframe');await fr.locator('#compare').click();await fr.locator('#insight').waitFor();await click('#exit');
 if(width===1440||width===390){
 let d=p.waitForEvent('download');await click('.cv');assert.ok(fs.readFileSync(await(await d).path()).equals(fs.readFileSync(path.join(__dirname,'CV_Fode_Kone.pdf'))));
 await click('a.button[href="#projects"]');await shot('pr');
 for(let i=0;i<5;i++){
 await p.locator('.item').nth(i).click();await fit();
 await click('#film');await p.waitForFunction(()=>document.querySelector('video').readyState>=2);await click('#exit');
 await click('#demo');await fr.locator('body').waitFor();await fr.locator('button').first().waitFor({state:'attached'});let body=await fr.locator('body').innerText();console.log(width,i,body.slice(0,38));assert.ok(body.length>100);await click('#exit');
 }}
 await click('#lang');await fit();await click('#query');await fr.locator('textarea').first().waitFor();await click('#exit');await p.close();console.log(width,'ok');
}
assert.deepEqual(errors,[]);
}finally{await browser.close()}
})().catch(e=>{console.error(e.message.slice(0,600));process.exitCode=1})