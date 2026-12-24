const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {execFileSync}=require('node:child_process');
const root='https://www.filezenith.com';
(async()=>{
 const browser=await chromium.launch({executablePath:execFileSync('which',['google-chrome'],{encoding:'utf8'}).trim(),headless:true});
 try {
 const page=await browser.newPage({viewport:{width:390,height:844},acceptDownloads:true});
 page.setDefaultTimeout(12000);
 page.on('pageerror', e=>console.warn('App error',e.message.slice(0,150)));
 await page.route('**/*', route=>new URL(route.request().url()).origin===root ? route.continue() : route.abort());
 const getFile=async btn=>{
   const [dl]=await Promise.all([page.waitForEvent('download'),btn.click()]);
   return fs.readFileSync(await dl.path());
 };
 const btn=name=>page.getByRole('button',{name});
 await page.goto(root+'/tools/exam-photo-resizer',{waitUntil:'load'});
 const fixture=await page.evaluate(()=>{
   const c=document.createElement('canvas'); c.width=400; c.height=460;
   const ctx=c.getContext('2d'); ctx.fillStyle='blue'; ctx.fillRect(0,0,200,460);
   ctx.fillStyle='yellow';ctx.fillRect(200,0,200,460);
   return c.toDataURL().split(',')[1];
 });
 await page.locator('input[type="file"]').first().setInputFiles({name:'test.png',mimeType:'image/png',buffer:Buffer.from(fixture,'base64')});
 for(const [name,value] of [['Width (px)','200'],['Height (px)','230'],['Maximum KB','50']]) await page.getByLabel(name,{exact:true}).fill(value);
 await btn('Create JPG').click();
 const photo=await getFile(btn('Download JPG'));
 assert.ok(photo.length<=50000&&photo[0]===255&&photo[1]===216);
 const dims=await page.evaluate(async data=>{
   const im=new Image(); im.src='data:image/jpeg;base64,'+data;await im.decode();return [im.naturalWidth,im.naturalHeight];
 },photo.toString('base64'));
 assert.deepEqual(dims,[200,230]);
 console.log('Verified resized JPG',dims,photo.length,'bytes');
 await page.goto(root+'/social/youtube-thumbnail-downloader',{waitUntil:'load'});
 await page.route('https://www.youtube.com/oembed**',r=>r.fulfill({json:{title:'Fixture video',author_name:'Fixture'},headers:{'access-control-allow-origin':'*'}}));
 await page.route('https://img.youtube.com/**',r=>r.fulfill({contentType:'image/jpeg',body:photo}));
 await page.route('**/api/download-image?*',r=>r.fulfill({contentType:'image/jpeg',body:photo}));
 await page.locator('#yt-url-input').fill('https://youtu.be/abcDEF0_9-1');
 await btn('Get Thumbnails').click();
 const thumb=await getFile(btn('Download JPG').first());
 assert.ok(thumb.equals(photo));
 console.log('Verified thumbnail download byte for byte with a mocked image provider');
 } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
