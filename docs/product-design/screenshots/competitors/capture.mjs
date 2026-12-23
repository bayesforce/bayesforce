// Read-only public-page capture. No sign-ins, forms, or challenge bypasses.
import { mkdir, readFile, writeFile, appendFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=dirname(fileURLToPath(import.meta.url));
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE ?? new URL('../../../../../bayesforce-ui/node_modules/@playwright/test/index.mjs',import.meta.url).href);
const inventory=JSON.parse(await readFile(join(root,'inventory.json'),'utf8'));
const scratch=process.env.REFERENCE_SCRATCH ?? '/tmp/bayesforce-competitor-research';
await mkdir(scratch,{recursive:true});
const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN ? {executablePath:process.env.CHROME_BIN} : {})});
const filter=process.env.REFERENCE_FILTER;
const queue=inventory.entries.filter(entry=>!filter || `${entry.products.join(' ')} ${entry.id} ${entry.page}`.includes(filter));
const results=[];
let next=0;
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function capture(entry) {
 const directory=join(root,entry.products[0],entry.id,entry.page);
 const relative=`${entry.products[0]}/${entry.id}/${entry.page}`;
 await mkdir(directory,{recursive:true});
 const metaPath=join(directory,'capture.json');
 if(!process.env.REFERENCE_RECAPTURE) {
  try { await access(metaPath);const previous=JSON.parse(await readFile(metaPath,'utf8'));if(previous.error || !previous.heroScreenshot || !previous.fullScreenshot) throw new Error('Incomplete capture');results.push(previous);return; } catch {}
 }
 const context=await browser.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:1,reducedMotion:'reduce'});
 const page=await context.newPage();
 page.setDefaultTimeout(3000);
 const record={...entry,capturedAt:new Date().toISOString(),directory:relative,viewport:{width:1440,height:1000},state:'unavailable'};
 try {
  await page.route('**/*',route=>route.request().resourceType()==='media'?route.abort():route.continue());
  try {
   const response=await page.goto(entry.url,{waitUntil:'domcontentloaded',timeout:35000});
   record.httpStatus=response?.status() ?? null;
  } catch(error) {record.navigationWarning=String(error.message).split('\n')[0];}
  await pause(1000);
  await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,2500))])).catch(()=>{});
  for(const name of [/^reject all$/i,/^reject optional cookies$/i,/^decline all$/i,/^only necessary$/i,/^necessary only$/i]) {
   const control=page.getByRole('button',{name}).first();
   if(await control.isVisible().catch(()=>false)) {await control.click({timeout:1500}).catch(()=>{});record.consent='Rejected optional cookies';break;}
  }
  const initialHeight=await page.evaluate(()=>document.documentElement.scrollHeight);
  for(let y=0;y<Math.min(initialHeight,36000);y+=900) {await page.evaluate(y=>scrollTo(0,y),y);await pause(90);}
  await pause(400);
  await page.evaluate(()=>scrollTo(0,0));
  await pause(500);
  const data=await page.evaluate(()=>{
   const visible=el=>{const r=el.getBoundingClientRect();const s=getComputedStyle(el);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none';};
   const headings=[...document.querySelectorAll('h1,h2,h3')].filter(visible).map(el=>({level:el.tagName,text:(el.innerText ?? el.textContent ?? '').trim(),size:getComputedStyle(el).fontSize,font:getComputedStyle(el).fontFamily}));
   const bodyText=document.body.innerText;
   const counts={};
   for(const el of [...document.querySelectorAll('h1,h2,h3,p,a,li')].filter(visible).slice(0,1800)) {const size=getComputedStyle(el).fontSize;counts[size]=(counts[size]??0)+1;}
   const links=[...document.querySelectorAll('a[href]')].filter(visible).map(a=>({text:(a.innerText ?? a.textContent ?? '').trim(),url:a.href})).filter(a=>a.text&&a.url.startsWith('http')).slice(0,200);
   return {title:document.title,text:bodyText.slice(0,50000),headings,links,fontFamily:getComputedStyle(document.body).fontFamily,fontSize:getComputedStyle(document.body).fontSize,typeSizes:counts,background:getComputedStyle(document.body).backgroundColor,height:document.documentElement.scrollHeight,images:[...document.images].filter(visible).length,videos:document.querySelectorAll('video').length,tabs:document.querySelectorAll('[role=tab]').length};
  });
  record.finalUrl=page.url();record.title=data.title;
  record.heroHeading=(data.headings.find(h=>h.level==='H1')?.text??'').split(/\s+/).slice(0,12).join(' ');
  const warningSurface=(data.title+' '+data.text.slice(0,550)).toLowerCase();
  record.state=/just a moment|verify you are human|checking your browser|access denied|attention required|security verification|robot check/.test(warningSurface)?'blocked':(record.httpStatus>=400?'unavailable':(data.text.trim().length<40?'empty':'captured'));
  record.observations={fontFamily:data.fontFamily,bodySize:data.fontSize,typeSizes:data.typeSizes,background:data.background,height:data.height,visibleImages:data.images,videos:data.videos,tabControls:data.tabs,headingCount:data.headings.length};
  await writeFile(join(scratch,`${entry.id}--${entry.page}.json`),JSON.stringify({...record,extracted:data},null,2));
  await page.screenshot({path:join(directory,'hero.jpg'),type:'jpeg',quality:76,animations:'disabled',timeout:15000});
  record.heroScreenshot=`${relative}/hero.jpg`;
  if(data.height<=50000) await page.screenshot({path:join(directory,'full.jpg'),fullPage:true,type:'jpeg',quality:68,animations:'disabled',timeout:20000});
  else {await page.screenshot({path:join(directory,'full.jpg'),clip:{x:0,y:0,width:1440,height:36000},type:'jpeg',quality:68,animations:'disabled',timeout:20000});record.captureLimit='First 36000px captured; page exceeds 50000px.';}
  record.fullScreenshot=`${relative}/full.jpg`;
 } catch(error) {record.error=String(error.message).split('\n')[0];}
 finally {
  await writeFile(metaPath,JSON.stringify(record,null,2)+'\n');
  await appendFile(join(root,'capture-progress.jsonl'),JSON.stringify({url:entry.url,state:record.state,directory:relative})+'\n');
  results.push(record);await context.close().catch(()=>{});
  console.log(`${results.length}/${queue.length} ${record.state} ${entry.domain} ${entry.page}`);
 }
}
try {
 await Promise.all(Array.from({length:Number(process.env.REFERENCE_WORKERS??3)},async()=>{while(next<queue.length){const entry=queue[next++];await capture(entry);}}));
 await writeFile(join(root,'manifest.json'),JSON.stringify({capturedAt:new Date().toISOString(),scope:inventory.scope,entries:results.sort((a,b)=>a.directory.localeCompare(b.directory))},null,2)+'\n');
 console.log('Complete',JSON.stringify(results.reduce((acc,row)=>(acc[row.state]=(acc[row.state]??0)+1,acc),{})));
} finally {await browser.close();}
