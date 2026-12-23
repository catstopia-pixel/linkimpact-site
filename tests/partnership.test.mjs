import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';

const template=fs.readFileSync('app/front/template.html','utf8');
const source=fs.readFileSync('app/front/render.ts','utf8').replace(/import \{ activityVideo \}[^\n]+/, 'const activityVideo=()=>null;');
const js=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText;
const {renderFront}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
const page=fs.readFileSync('app/partnership/template.html','utf8');

test('Partnership is a direct navigation link between CHAPTERS and the language controls',()=>{
 const html=renderFront(template,[],[],{});
 const header=html.match(/<header class="header">[\s\S]*?<\/header>/)[0];
 assert.match(header,/class="partnership-nav ko" lang="ko" href="\/partnership\?lang=ko"/);
 assert.match(header,/class="partnership-nav en" lang="en" href="\/partnership\?lang=en"/);
 const chapter=header.indexOf('class="chapters-menu"');
 const link=header.indexOf('class="partnership-nav ko"');
 const lang=header.indexOf('class="lang-toggle"');
 assert.ok(chapter>=0&&chapter<link&&link<lang);
 assert.match(html,/body\.chapters-open \.hero \.partnership-nav\{display:none!important/);
 assert.match(header,/href="#notices"/);
 assert.match(header,/href="#explore"/);
 assert.match(header,/href="#support"/);
});

test('Partnership page uses the actual Iksan survey aggregates and distinguishes proposed features',()=>{
 assert.match(page,/27<\/b>/);assert.match(page,/20<\/b>/);assert.match(page,/4<\/b>/);assert.match(page,/7<\/b>/);
 assert.match(page,/청설모 흔적은 추정 기록/);
 assert.match(page,/카메라별 기록 종 기입란은 비어 있어/);
 assert.match(page,/AI 정확도 검증 시험은 아니며/);
 assert.match(page,/아직 구현되지 않은 제안 기능/);
 assert.doesNotMatch(page,/1055-5|보고서 작성자|Li Yingnan|가상의 실제/);
 assert.match(page,/\?lang=en/);assert.match(page,/\?lang=ko/);
 const ids=new Set(Array.from(page.matchAll(/\bid="([^"]+)"/g),m=>m[1]));
 for(const m of page.matchAll(/href="#([^"]+)"/g))assert.ok(ids.has(m[1]),m[1]);
 for(const m of page.matchAll(/src="(\/[^"]+)"/g))assert.ok(fs.existsSync('public'+m[1]),m[1]);
});

test('Public PDF is available in both languages, with no source report attachment',()=>{
 const path='/reports/naturelens-iksan-2026-public-report.pdf';
 assert.equal(page.split('href="'+path+'" download').length-1,2);
 const pdf=fs.readFileSync('public'+path);
 assert.equal(pdf.subarray(0,5).toString(),'%PDF-');
 assert.ok(pdf.length>10000 && pdf.length<1000000);
 assert.match(page,/민감 위치 및 개인 작성자 정보 제외/);
});

test('Data-first page has 27 report-derived taxa and a bilingual cooperation landing',()=>{
 const records=JSON.parse(page.match(/<script type="application\/json" id="species-data">([\s\S]*?)<\/script>/)[1]);
 assert.equal(records.length,27);
 assert.equal(records.filter(r=>r.kind==='bird').length,23);
 assert.equal(records.filter(r=>r.kind==='mammal').length,4);
 assert.equal(records.filter(r=>r.protected).length,4);
 assert.equal(records.filter(r=>r.hasReportDate).length,19);
 assert.equal(records.find(r=>r.ko==='삵').evidence[0],'흔적 · 배설물');
 assert.equal(records.find(r=>r.ko==='삵').date,'2026.11.08');
 assert.equal(records.find(r=>r.ko==='황조롱이').hasReportDate,false);
 assert.ok(records.every(r=>r.hasReportDate||r.date==='2026.11.07–08'));
 assert.equal(records.filter(r=>r.image).length,27);
 assert.ok(records.every(r=>r.credit?.url.startsWith('https://commons.wikimedia.org/wiki/File:')&&r.credit?.author&&r.credit?.license&&r.credit?.licenseUrl.startsWith('https://creativecommons.org/')));
 const cached=records.filter(r=>r.image.startsWith('/partnership/reference-photos/'));
 assert.equal(cached.length,19);
 assert.ok(cached.every(r=>fs.existsSync('public'+r.image)&&fs.readFileSync('public'+r.image).subarray(0,3).equals(Buffer.from([0xff,0xd8,0xff]))));
 assert.ok(records.every(r=>r.image.startsWith('https://')||r.image.startsWith('/partnership/reference-photos/')));
 const cards=[...page.matchAll(/<button type="button" class="species-card" data-id="(\d+)"[\s\S]*?<\/button>/g)];
 assert.equal(cards.length,27);
 for(const [,id] of cards){const r=records.find(r=>r.id===Number(id));const card=cards.find(c=>c[1]===id)[0];assert.ok(card.includes('src="'+r.image+'"'));assert.ok(card.includes('종 참고 이미지')&&card.includes('Reference photo'));assert.ok(!card.includes('현장 기록 · 사진 비공개'))}
 assert.match(page,/실제 익산 현장 촬영본이 아닙니다/);
 assert.match(page,/not Iksan field photographs/);
 assert.match(page,/object-position:50% 38%/);
 assert.match(page,/\.species-image\{[^}]*aspect-ratio:4\/3;overflow:hidden/);
 assert.match(page,/\.species-card img\{[^}]*height:100%;aspect-ratio:4\/3/);
 assert.match(page,/exhibition-visitors.webp/);
 assert.match(page,/href="\/partnership\/cooperation\?lang=ko"/);
 const landing=fs.readFileSync('app/partnership/cooperation/template.html','utf8');
 assert.match(landing,/href="\/partnership\?lang=ko"/);
 assert.match(landing,/기업협력 문의하기/);
});

test('Both partner pages have bilingual, above-the-fold cross-navigation and responsive action groups',()=>{
 const hero=page.match(/<section class="data-hero">[\s\S]*?<\/section>/)[0];
 assert.match(hero,/class="hero-partner"/);
 assert.match(hero,/기업 협력 보기/);
 assert.match(hero,/View partnerships/);
 for(const lang of ['ko','en'])assert.ok(hero.includes('href="/partnership/cooperation?lang='+lang+'"'));
 const landing=fs.readFileSync('app/partnership/cooperation/template.html','utf8');
 const program=landing.match(/<section id="program" class="program">[\s\S]*?<\/section>/)[0];
 for(const lang of ['ko','en'])assert.ok(program.includes('href="/partnership?lang='+lang+'"'));
 assert.match(program,/WILD WATCH 기록 보기/);
 assert.match(landing,/class="actions hero-actions"/);
 assert.match(landing,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
});
