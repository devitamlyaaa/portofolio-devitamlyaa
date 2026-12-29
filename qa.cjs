const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const server=require('node:http').createServer((req,res)=>{
 let path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 if(path==='/projects/kencana'){res.writeHead(301,{Location:path+'/'});return res.end()}
 if(path.endsWith('/'))path+='index.html';
 if(!/^\/[\w .\/-]+$/.test(path)||path.includes('..')||!fs.existsSync('dist'+path)){res.statusCode=404;return res.end()}
 res.setHeader('Content-Type',({html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',json:'application/json',jpg:'image/jpeg',pdf:'application/pdf'})[path.split('.').pop()]||'application/octet-stream');
 res.end(fs.readFileSync('dist'+path))
});
(async()=>{
 await new Promise(r=>server.listen(4173,'127.0.0.1',r));
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
 const p=await browser.newPage({reducedMotion:'reduce'});
 p.setDefaultTimeout(5000);
 const base='http://127.0.0.1:4173';
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',res=>{if(res.status()>=400)errors.push(res.url())});
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 if(process.env.OFFLINE) await p.route('https://**',r=>r.fulfill({contentType:'text/css',body:''}));
 async function audit(name){
   await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
   console.log(name,JSON.stringify(await p.evaluate(async()=> (await axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target).slice(0,4)]))));
   if(process.env.QA_CAPTURE) await p.screenshot({path:require('node:path').join(process.env.TEMP,name+'.jpg'),quality:75});
 }
 async function layout(){
 const info=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth,Array.from(document.querySelectorAll('a[href^="#"],a[href^="/#"]')).filter(a=>a.pathname===location.pathname&&!document.getElementById(a.hash.slice(1))).map(a=>a.href),document.querySelectorAll('h1').length]);
 assert.deepEqual(info,[info[1],info[1],[],1]);
 }
 for(const width of [375,390,768,1280,1440,1920]){
 await p.setViewportSize({width,height:900});
 await p.goto(base);
 await p.evaluate(()=>document.fonts.ready);
 await p.waitForSelector('.featured .work');
 if(width===375)console.log('font',await p.evaluate(()=>[...document.fonts].some(f=>f.status==='loaded')));
 await layout();
 if(width===1280 || width===375) await audit("devita"+width);
 assert.equal(await p.locator('.project-item').count(),9);
 assert.equal(await p.locator('.work').count(),4);
 for(const [key,count] of Object.entries({enterprise:3,full:7,front:5,ai:1,iot:2,tools:4,all:13})){
   await p.click('[data-filter="'+key+'"]');
   assert.equal(await p.locator('[data-tags]:visible').count(),count);
   await layout();
 }
 await p.click('.work summary');
 await p.waitForSelector('.work details p');
 await p.click('.work summary');
 if(process.env.QA_CAPTURE && width===1280)await p.locator('.featured').screenshot({path:require('node:path').join(process.env.TEMP,'devita-work.jpg')});
 assert.equal(await p.locator('.exp-item').count(),4);
 if(width===375){
 const dl=p.waitForEvent('download');await p.click('#hero [download]');console.log((await dl).suggestedFilename());
 console.log(await p.locator('#contact a').evaluateAll(links=>links.map(a=>a.href)));
 }
 await p.click('#hero a[href="#projects"]');await p.waitForURL('**/#projects');
 await p.click('#hero a[href="#contact"]');await p.waitForURL('**/#contact');
 for(const id of ['about','skills','experience','contact','projects']){
 if(width<=960)await p.click('#menu');
 await p.click('nav a[href="/#'+id+'"]');
 await p.waitForURL('**/#'+id)
 }
 await p.click('#lang-btn-id');await layout();
 assert.equal(await p.locator('.filters button').first().innerText(),'Semua proyek');
 assert.match(await p.locator('#about').innerText(),/Saya Devita/);
 assert.equal(await p.locator('#about').getByText(/Kencana/).count(),0);
 assert.equal(await p.locator('#projects .work svg').count(),4);
 assert.equal(await p.locator('.exp-item .work-stack').count(),4);
 await p.click('.work a[href="/projects/kencana/"]');
 await p.waitForSelector('#metrics strong');
 assert.equal(await p.locator('html').getAttribute('lang'),'id');
 await layout();await p.click('#lang-btn-en');
 if(width===1280)await audit('kencana');
 for(const s of await p.locator('summary').all()){
 await s.click();await layout()
 }
 await p.reload();await p.waitForSelector('#metrics strong');
 await p.goBack();await p.goForward();
 await p.goto(base+'/projects/kencana');await layout();
 console.log(width,'pass')
 }
 const config=JSON.parse(fs.readFileSync('kencana.json'));
 for(const k of ['website/overview','admin/overview','crm/overview'])config.assets[k].approved=true;
 await p.route('**/kencana.json',r=>r.fulfill({json:config}));
 await p.route('**/*.webp',r=>r.request().url().includes('/crm/')?r.fulfill({body:'invalid'}):r.fulfill({path:'assets/images/foto_1.jpg',contentType:'image/jpeg'}));
 await p.reload();await p.click('.flag .gallery button:first-child');
 await p.keyboard.press('ArrowRight');await p.waitForSelector('dialog p:text("2 / 2")');
 await p.click('dialog button:nth-child(2)');await p.waitForSelector('img.zoom');
 await p.keyboard.press('ArrowLeft');await p.waitForSelector('dialog p:text("1 / 2")');
 await p.keyboard.press('Escape');await p.waitForSelector('dialog',{state:'hidden'});
 await p.locator('summary').nth(3).click();await p.waitForSelector('[data-gallery=crm] > div:first-child');
 console.log('lightbox + fallback pass');
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
