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
