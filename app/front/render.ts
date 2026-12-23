import { activityVideo } from "../lib/publish-activity-updates";
import type { Post } from "../lib/content";
export type Location = {sourceId:number|null;chapter:number;lat:number;lng:number;place_ko:string;place_en:string};
const escape = (v:unknown) => String(v??"").replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
function safeUrl(value:string, fallback="/") {return /^(https?:\/\/|\/(?!\/))/.test(value)?value:fallback;}
function media(key:string|null) {return key ? safeUrl(key.startsWith("/")||/^https?:/.test(key)?key:`/api/media/${encodeURIComponent(key)}`) : "";}
function bilingual(ko:string,en:string) {return `<span class="ko">${escape(ko)}</span><span class="en">${escape(en||ko)}</span>`;}
function text(v:string) {return escape(v.replace(/\[\[[A-Z0-9_]+\]\]/g,"").trim()).replace(/\n/g,"<br>");}
function gallery(v:string) {try{const a=JSON.parse(v);return Array.isArray(a)?a.filter((x:unknown)=>typeof x==='string').map((x:string)=>media(x)).filter(Boolean):[]}catch{return []}}
const responsiveCSS=`[hidden]{display:none!important}html[lang="ko"] .en,html[lang="en"] .ko{display:none!important}.body-copy{overflow-wrap:anywhere}.body-copy p{white-space:normal}.article-media img,.photo-gallery img{max-width:100%;height:auto}.bank-support .en{font-family:inherit}.collection-grid:empty:after{content:'LINKIMPACT · Coming soon';padding:20px;color:#375e4e}@media(max-width:600px){.bank-support h1{font-size:clamp(30px,8vw,48px)}.bank-number{font-size:clamp(22px,6vw,40px)}.bank-copy{width:100%}.article-inner{min-width:0}.notice-card{min-width:0}.notice-card h3{overflow-wrap:anywhere}}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*:before,*:after{animation:none!important;transition:none!important}}`;
export function renderFront(template:string, locations:Location[], posts:Post[], front:Record<string,string>) {
 const activities=posts.filter(p=>p.type==='activity'&&p.status==='published');
 const notices=posts.filter(p=>p.type==='notice'&&p.status==='published');
 const locate=(p:Post)=>locations.find(l=>l.sourceId===p.id)||(p.content_ko.includes('[[DIGITAL_SAFETY_2026]]')?{sourceId:p.id,chapter:2,lat:37.5665,lng:126.978,place_ko:'서울 · 디지털 생활안전 교육',place_en:'SEOUL · DIGITAL SAFETY EDUCATION'}:undefined);
 const chapter=(p:Post)=>(p.content_ko.includes('[[INVISIBLE_LIFE_2026]]')||p.content_ko.includes('[[GYEONGGI_FORUM_2026]]'))?0:locate(p)?.chapter??2;
 const slots:Record<string,string>={RESPONSIVE_CSS:responsiveCSS,DONATE_URL:escape(safeUrl(front.donate_url||'', 'https://together.kakao.com/fundraisings/139701/story'))};
 const lead=activities[0];
 slots.HERO=lead?`<div class="chapter-no"><i></i>CHAPTER ${String(chapter(lead)+1).padStart(2,'0')}</div><div class="kicker">${bilingual(lead.category,lead.category)}</div><h1>${bilingual(lead.title_ko,lead.title_en)}</h1><p>${bilingual(lead.excerpt_ko,lead.excerpt_en)}</p><a class="learn" href="#detail-${lead.id}">${bilingual('자세히 보기','LEARN MORE')}<i></i></a>`:`<h1>LINKIMPACT</h1><p>${bilingual('연결은 설계되어야 한다.','Connection must be designed.')}</p>`;
 slots.RIBBON=activities.map(p=>`<a href="#detail-${p.id}" aria-label="${escape(p.title_ko)}"></a>`).join('');
 for(let i=0;i<6;i++) {
  const list=activities.filter(p=>chapter(p)===i);
  slots[`COUNT_${i}`]=String(list.length).padStart(2,'0');
  slots[`CHAPTER_${i}`]=list.map((p,index)=>`<a class="story-link" href="#detail-${p.id}"><span class="story-no">${String(index+1).padStart(2,'0')}</span><div><strong>${bilingual(p.title_ko,p.title_en)}</strong><small>${bilingual(locate(p)?.place_ko||p.category,locate(p)?.place_en||p.category)}</small></div><span class="arr">↗</span></a>`).join('');
 }
 slots.NOTICES=notices.map(p=>`<a class="notice-card" data-post-link href="/news/${p.id}?lang=ko"><span class="notice-state">${bilingual('공지사항','NOTICE')}</span><div><h3>${bilingual(p.title_ko,p.title_en)}</h3><p>${bilingual(p.excerpt_ko,p.excerpt_en)}</p><div class="notice-meta"><span class="notice-chip">${escape(p.category)}</span><span class="notice-chip">${escape((p.event_date||p.created_at).slice(0,10))}</span></div></div><span class="arr">↗</span></a>`).join('')||`<p>${bilingual('등록된 공지사항이 없습니다.','No notices published yet.')}</p>`;
 slots.MAP_DATA=JSON.stringify(activities.flatMap(p=>{const l=locate(p);return l?[{...l,id:p.id,title_ko:p.title_ko,title_en:p.title_en||p.title_ko,image:media(p.image_key)}]:[]})).replace(/</g,'\\u003c');
 slots.DRAWERS=activities.map((p,index)=>{
  const l=locate(p),date=escape((p.event_date||p.created_at).slice(0,10)),title=bilingual(p.title_ko,p.title_en);
  const photos=gallery(p.gallery_json);const video=activityVideo(front,p.id);const next=activities[(index+1)%activities.length];
  return `<section class="drawer" id="detail-${p.id}" data-story-id="${p.id}" aria-labelledby="detail-title-${p.id}"><a class="drawer-close" aria-label="Close" href="#home">×</a><aside class="drawer-map" ${l?`data-lat="${l.lat}" data-lng="${l.lng}" data-place-ko="${escape(l.place_ko)}" data-place-en="${escape(l.place_en)}" data-zoom="11"`:''} style="background:linear-gradient(145deg,#08372f,#176958)">${l?`<div class="chapter-map" id="chapter-map-${p.id}" aria-hidden="true"></div>`:''}<div class="map-pin"><span class="pin-box"></span>${bilingual(l?.place_ko||p.category,l?.place_en||p.category)}</div><div class="map-topline"><div><div class="eyebrow">LINKIMPACT · ACTIVITY</div><div class="place">${bilingual(l?.place_ko||p.category,l?.place_en||p.category)}</div></div><div class="map-zoom-status"></div></div></aside><article class="article"><div class="article-inner"><div class="tags"><span class="tag">${escape(p.category)}</span><span class="tag light">${date}</span></div><h1 id="detail-title-${p.id}">${title}</h1><h2>${bilingual(p.excerpt_ko,p.excerpt_en)}</h2>${p.image_key?`<figure class="article-media actual-media"><img src="${escape(media(p.image_key))}" alt="${escape(p.title_ko)}" loading="lazy"></figure>`:''}<div class="body-copy ko"><p>${text(p.content_ko)}</p></div><div class="body-copy en"><p>${text(p.content_en||p.content_ko)}</p></div>${photos.length?`<div class="photo-gallery">${photos.map(src=>`<img src="${escape(src)}" alt="${escape(p.title_ko)}" loading="lazy">`).join('')}</div>`:''}${video?`<section class="activity-video" style="margin-top:40px"><h2>${bilingual('활동 영상','Activity video')}</h2><video controls playsinline preload="metadata" poster="${escape(media(p.image_key))}" src="${escape(video)}" style="width:100%;height:auto;border-radius:16px">${bilingual('이 브라우저에서는 영상을 재생할 수 없습니다.','Your browser does not support video playback.')}</video></section>`:''}</div><footer class="article-footer"><div><h2>LINKIMPACT</h2><p>${bilingual('연결은 설계되어야 한다.','Connection must be designed.')}</p></div><div class="footer-nav"><a class="nav-pill" href="#home">← HOME</a><a class="nav-pill" href="#explore">EXPLORE ↗</a><a class="nav-pill" href="#detail-${next.id}">${bilingual('다음','NEXT')} →</a></div></footer></article></section>`;
 }).join('');
 const footerLeaf="<a aria-label=\"NatureLens · 네이처렌즈\" title=\"NatureLens · 네이처렌즈\" href=\"https://naturelens.kr/\" target=\"_blank\" rel=\"noopener noreferrer\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20 3c-8 0-14 3-14 9a6 6 0 0 0 6 6c6 0 9-6 8-15Z\"></path><path d=\"M4 21 16 9\"></path><path d=\"M10 15v-4M10 15h4\"></path></svg></a>";
 return partnershipNavigation(responsiveExplore(template)).replace(/(<div class="explore-counter"><b>)\d+(<\/b>)/,(_match,open,close)=>open+activities.length+close).replace('<div class="li-social">', '<div class="li-social">'+footerLeaf).replace(/\{\{([A-Z_0-9]+)\}\}/g,(_,key)=>slots[key]??'').replace(/(<div class="year-mark">[\s\S]*?<\/div>)\s*(<a class="share"[^>]*>[\s\S]*?<\/a>)/,'<div class="hero-utility-row">$1$2</div>').replace('<html','<html data-li-layout="front"').replace('</head>','<link rel="stylesheet" href="/styles/responsive-layout.css?v=20261223"></head>');
}

/** Keep the geographic plane fully visible; allow dragging after a place zoom. */
export function responsiveExplore(template: string) {
 return template
  .replace('base=Math.max(r.width/1000,r.height/500)', 'base=Math.max(.01,Math.min(Math.max(1,r.width-48)/1000,Math.max(1,r.height-64)/500))')
  .replace(' function setTransform(scale,x,y){', ' let view={scale:1,x:0,y:0},drag=null;\n function setTransform(scale,x,y){view={scale,x,y};')
  .replace(' renderMarkers();requestAnimationFrame(fit);', `
 const picker=document.createElement('select');picker.className='explore-location-picker';
 picker.setAttribute('aria-label','활동 지역 선택 / Choose a location');windowEl.appendChild(picker);
 const drawMarkers=renderMarkers;
 renderMarkers=()=>{drawMarkers();picker.innerHTML='<option value="">'+(lang()==='en'?'Choose an activity location':'활동 지역을 선택하세요')+'</option>'+clusters.map((c,i)=>'<option value="'+i+'">'+esc(placeName(c.items[0]))+' · '+c.items.length+'</option>').join('');};
 picker.addEventListener('change',()=>{if(picker.value!=='')selectCluster(Number(picker.value));});
 document.querySelector('.explore-reset')?.addEventListener('click',()=>{picker.value='';});
 document.getElementById('explore-back-world')?.addEventListener('click',()=>{picker.value='';});
 const observer=new ResizeObserver(()=>{if(location.hash==='#explore'){fit();closeSheet();picker.value='';}});
 observer.observe(windowEl);
 windowEl.addEventListener('pointerdown',e=>{
  if(!windowEl.classList.contains('is-zoomed')||e.target.closest('button,a,select,.place-sheet'))return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,originX:view.x,originY:view.y};
  windowEl.setPointerCapture(e.pointerId);windowEl.classList.add('is-dragging');
 });
 windowEl.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const r=windowEl.getBoundingClientRect(),w=1000*view.scale,h=500*view.scale;
  const clamp=(value,size,viewport)=>size<=viewport?(viewport-size)/2:Math.min(0,Math.max(viewport-size,value));
  setTransform(view.scale,clamp(drag.originX+e.clientX-drag.x,w,r.width),clamp(drag.originY+e.clientY-drag.y,h,r.height));
 });
 const endDrag=()=>{drag=null;windowEl.classList.remove('is-dragging');};
 windowEl.addEventListener('pointerup',endDrag);windowEl.addEventListener('pointercancel',endDrag);
 windowEl.addEventListener('lostpointercapture',endDrag);
 renderMarkers();requestAnimationFrame(fit);`)
  .replace('</head>', `<style id="explore-responsive-fit">
 #explore .explore-map-window{touch-action:none}
 #explore .explore-map-window.is-zoomed{cursor:grab}
 #explore .explore-map-window.is-dragging{cursor:grabbing}
 #explore .explore-map-window.is-dragging .explore-map-plane{transition:none}
 #explore .place-sheet{touch-action:pan-x pan-y}
 #explore .explore-location-picker{display:none;position:absolute;z-index:30;left:18px;right:18px;bottom:58px;width:calc(100% - 36px);padding:13px;border:1px solid #426d4b;border-radius:10px;background:#143320;color:#eaffea;font:inherit;font-size:12px}
 @media(max-width:900px){#explore .explore-location-picker{display:block}#explore .is-zoomed .explore-location-picker{display:none}}
 @media(max-width:600px){#explore .place-marker-card{width:44px}#explore .place-marker-thumb{width:44px;height:44px}#explore .place-marker-count{min-width:18px;height:18px}}
 </style></head>`);
}

// Preserve the chapter overlay and the existing language controls; partnership is a direct page link.
export function partnershipNavigation(template: string) {
 const langToggle='<div aria-label="Language" class="lang-toggle"><label for="lang-ko">KO</label><label for="lang-en">EN</label></div>';
 const navEnd='</details>\n</div>\n</header>';
 const link='<a class="partnership-nav ko" lang="ko" href="/partnership?lang=ko">PARTNERSHIP <span aria-hidden="true">↗</span></a><a class="partnership-nav en" lang="en" href="/partnership?lang=en">PARTNERSHIP <span aria-hidden="true">↗</span></a>';
 if (!template.includes(langToggle)||!template.includes(navEnd)) return template;
 return template.replace(langToggle,'').replace(navEnd,'</details>'+link+langToggle+'\n</div>\n</header>')
  .replace('</head>',`<style id="partnership-navigation">
 .hero .partnership-nav{display:inline-flex;align-items:center;justify-content:center;gap:6px;flex-shrink:0;border:1px solid rgba(255,255,255,.65);border-radius:999px;height:clamp(36px,3.7vw,45px);padding:0 clamp(10px,1.1vw,18px);font-size:clamp(9px,.8vw,12px);font-weight:700;white-space:nowrap;color:#fff;background:rgba(4,17,9,.38);backdrop-filter:blur(8px);transition:background .2s}
 .hero .partnership-nav:hover,.hero .partnership-nav:focus-visible{background:#a6e8b2;color:#102016}
 .hero .partnership-nav:focus-visible{outline:2px solid #fff;outline-offset:3px}
 body.chapters-open .hero .partnership-nav{display:none!important;pointer-events:none!important}
 @media(min-width:761px) and (max-width:1050px){.hero .header{grid-template-columns:auto minmax(0,1fr) auto!important}}
 @media(max-width:760px){
 .hero .header{grid-template-columns:36px minmax(0,1fr) 36px!important;grid-template-rows:auto auto!important;row-gap:8px!important;padding:9px 10px!important}
 .hero .header .audio{grid-column:1;grid-row:1}
 .hero .header .brand{grid-column:2;grid-row:1}
 .hero .header-right{grid-column:1/-1;grid-row:2;justify-self:center!important;max-width:100%;gap:6px!important}
 .hero .partnership-nav{height:34px;padding:0 10px;font-size:10px}
 body.chapters-open .hero .header-right{grid-row:1}
 }
 @media(max-width:340px){.hero .header-right{gap:4px!important}.hero .partnership-nav{font-size:9px;padding:0 8px}}
 </style></head>`);
}
