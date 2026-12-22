import fs from 'node:fs';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { chromium } from 'playwright';
const source=fs.readFileSync('app/front/render.ts','utf8').replace(/import \{ activityVideo \}[^\n]+/, 'const activityVideo=()=>null;');
const js=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText;
const {renderFront}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
const template=fs.readFileSync('app/front/template.html','utf8');
const article={id:1,status:'published',type:'activity',category:'NatureLens',title_ko:'보이지 않는 생명',title_en:'INVISIBLE LIFE',excerpt_ko:'생물다양성 기록 활동',excerpt_en:'Biodiversity recording',content_ko:'현장 조사',content_en:'Field survey',event_date:'2026-12-13',created_at:'2026-12-13',image_key:null,gallery_json:'[]'};
const home=renderFront(template,[],[article],{});
const partnership=fs.readFileSync('app/partnership/template.html','utf8');
const browser=await chromium.launch({headless:true,executablePath:process.env.QA_CHROME||undefined});
fs.mkdirSync('qa-screenshots',{recursive:true});
try{
for(const width of [320,390,768,1024,1440]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce',acceptDownloads:true});
 await page.route('**/*',async route=>{
 const url=new URL(route.request().url());
 if(url.hostname!=='local.test')return route.abort();
 if(url.pathname==='/')return route.fulfill({contentType:'text/html; charset=UTF-8',body:home});
 if(url.pathname==='/partnership')return route.fulfill({contentType:'text/html; charset=UTF-8',body:partnership.replace('<html lang="ko">','<html lang="'+(url.searchParams.get('lang')==='en'?'en':'ko')+'">')});
 const file='public'+url.pathname;
 if(!fs.existsSync(file)||!fs.statSync(file).isFile())return route.fulfill({status:404,body:'Not found'});
 return route.fulfill({path:file});
 });
 await page.goto('http://local.test/',{waitUntil:'domcontentloaded'});
 await page.locator('#butterfly-intro').waitFor({state:'hidden',timeout:15000});
 await page.locator('.hero .lang-toggle label[for="lang-en"]').click();
 const nav=page.locator('.hero .partnership-nav.en');
 assert.ok(await nav.isVisible(),width+' missing EN menu');
 const chapter=page.locator('.hero .chapters-menu>summary'),lang=page.locator('.hero .lang-toggle');
 const [a,b,c]=await Promise.all([chapter.boundingBox(),nav.boundingBox(),lang.boundingBox()]);
 assert.ok(b.x>=0&&b.x+b.width<=width+1,width+' clipped menu '+JSON.stringify(b));
 assert.ok(a.x+a.width<=b.x+1&&b.x+b.width<=c.x+1,width+' menu order/overlap '+JSON.stringify([a,b,c]));
 await chapter.click();
 await nav.waitFor({state:'hidden'});
 await page.locator('.menu-close-btn').click();
 await nav.waitFor({state:'visible'});
 if(width===390||width===1440)await page.screenshot({path:'qa-screenshots/home-'+width+'.png'});
 await nav.click();
 await page.waitForURL('**/partnership?lang=en');
 assert.equal(await page.locator('html').getAttribute('lang'),'en');
 await page.locator('html[lang=en] .nav a[aria-label="한국어"]').click();
 assert.equal(await page.locator('html').getAttribute('lang'),'ko');
 for(const locale of ['ko','en']){
 if(locale==='en')await page.locator('.nav a[aria-label="English"]').click();
 assert.equal(await page.locator('html').getAttribute('lang'),locale);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),width+' '+locale+' horizontal overflow');
 await page.locator('#report summary').click();
 assert.ok(await page.locator('#report').getAttribute('open')!==null);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),width+' '+locale+' expanded report overflow');
 const downloadLink=page.locator('.report-download a.'+locale);
 assert.ok(await downloadLink.isVisible());
 const [download]=await Promise.all([page.waitForEvent('download'),downloadLink.click()]);
 assert.equal(download.suggestedFilename(),'naturelens-iksan-2026-public-report.pdf');
 assert.equal(await download.failure(),null);
 if(width===390||width===1440){
 await page.screenshot({path:'qa-screenshots/report-'+locale+'-'+width+'.png'});
 }
 await page.locator('#report summary').click();
 if(width===390||width===1440)await page.screenshot({path:'qa-screenshots/partnership-'+locale+'-'+width+'.png',fullPage:true});
 }
 console.log(width+'px: main navigation order, chapter open/close, languages, report expansion, overflow checks, and actual PDF downloads PASS');
 await page.close();
}
} finally {await browser.close();}
