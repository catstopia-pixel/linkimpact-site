/** Fixed, one-time editorial updates. Markers preserve subsequent dashboard edits. */
export const safetyVideo = '/activities/digital-safety-2026/activity-film.mp4';
export function activityVideo(settings:Record<string,string>,id:number):string|null {
 const value=settings[`post_video_${id}`];
 return value && /^\/activities\/[a-zA-Z0-9/_-]+\.mp4$/.test(value)?value:null;
}

export async function updateSafetyMedia(db:D1Database) {
 const key='content:digital-safety-2026:media:v2';
 if(await db.prepare('SELECT value FROM front_settings WHERE key=?').bind(key).first()) return;
 const row=await db.prepare("SELECT * FROM posts WHERE id=48 AND content_ko LIKE '%[[DIGITAL_SAFETY_2026]]%'").first<{id:number}>();
 if(!row) return;
 const now=new Date().toISOString();
 const photos=Array.from({length:8},(_,i)=>`/activities/digital-safety-2026/photo-${String(i+1).padStart(2,'0')}.webp`);
 await db.batch([
  db.prepare('INSERT OR IGNORE INTO front_settings(key,value) SELECT ?,? WHERE NOT EXISTS(SELECT 1 FROM front_settings WHERE key=?)').bind(key+':backup',JSON.stringify(row),key),
  db.prepare('UPDATE posts SET image_key=?,gallery_json=?,updated_at=? WHERE id=? AND NOT EXISTS(SELECT 1 FROM front_settings WHERE key=?)').bind(photos[0],JSON.stringify(photos.slice(1)),now,row.id,key),
  db.prepare('INSERT OR REPLACE INTO front_settings(key,value) SELECT ?,? WHERE NOT EXISTS(SELECT 1 FROM front_settings WHERE key=?)').bind(`post_video_${row.id}`,safetyVideo,key),
  db.prepare('INSERT OR IGNORE INTO front_settings(key,value) VALUES(?,?)').bind(key,now),
 ]);
}

export const editorialArticles = [
  {
    "marker": "[[BAMBOO_CAMPAIGN_2026]]",
    "key": "content:bamboo-campaign-2026:published:v1",
    "title_ko": "한 번의 후원이 다음 복원으로: 필리핀 태풍 피해지역 대나무 1,000그루 프로젝트",
    "title_en": "One Contribution, Lasting Restoration: A 1,000-Bamboo Project for Typhoon-Affected Communities in the Philippines",
    "excerpt_ko": "총 3,432명이 함께한 카카오같이가치 모금이 완료되어, 링크임팩트는 필리핀 누에바비즈카야의 하천변 식생 복원과 현지 육묘를 위한 다음 단계를 진행하고 있습니다.",
    "excerpt_en": "With the Kakao Together fundraising phase completed and 3,432 participants involved, LINKIMPACT is progressing to the next stage of riverbank restoration and local seedling cultivation in Nueva Vizcaya, Philippines.",
    "content_ko": "태풍이 지나간 뒤에는 무너진 건물만 남는 것이 아닙니다. 하천변의 식생이 사라지고 토양이 유실되면, 주민의 농경지와 생활공간도 다음 폭우에 더 취약해질 수 있습니다. 링크임팩트는 필리핀 누에바비즈카야(Nueva Vizcaya)의 태풍 피해 하천을 대상으로 대나무 1,000그루 식재와 현지 묘목장 조성을 목표로 하는 복원 사업을 추진하고 있습니다.\n\n이 사업은 카카오같이가치 모금함 ‘대나무 1,000그루로 태풍에 무너진 마을을 되살립니다’를 통해 소개됐습니다. 모금에는 직접기부와 참여기부를 합쳐 총 3,432명이 함께했습니다. 모금이 완료되어 현재 사업 실행을 위한 다음 단계를 진행 중입니다.\n\n사업이 지향하는 첫 단계는 태풍으로 훼손된 하천변에 대나무를 심어 식생 회복을 돕는 것입니다. 대나무가 뿌리를 내리고 자라면서 흙을 붙잡고 토양 유실을 줄이는 데 기여하도록 하는 구상입니다. 식재 자체를 재난 방지의 완성으로 보지 않고, 현지 환경과 생육 상황에 맞춘 관리가 뒤따라야 할 복원 과정으로 바라봅니다.\n\n또 하나의 축은 지역에서 다음 묘목을 키우는 작은 묘목장(Nursery)입니다. 심은 개체가 고사하거나 추가 복원이 필요할 때 현지에서 기른 묘목으로 보식할 수 있도록 하는 계획입니다. 외부에서 묘목을 구해 한 번 심는 데 그치지 않고, 식재와 육묘, 보식이 이어지는 구조를 만들고자 합니다.\n\n링크임팩트가 만들고자 하는 변화는 ‘1,000그루’라는 숫자를 넘어섭니다. 주민과 현지 관계기관이 함께 묘목을 키우고 관리하며, 한 번의 후원이 다음 복원으로 이어지는 기반을 만드는 것입니다. 모금에 함께한 3,432명의 참여를 바탕으로, 자연과 지역사회의 회복을 위한 다음 단계를 진행하고 있습니다.\n\n출처: https://together.kakao.com/fundraisings/139701/story",
    "content_en": "A typhoon leaves more than damaged buildings behind. When riverbank vegetation disappears and soil is washed away, farmland and living spaces can become more vulnerable to the next heavy rainfall. LINKIMPACT is pursuing a restoration project in typhoon-affected river areas of Nueva Vizcaya, Philippines, with the goal of planting 1,000 bamboo plants and establishing a small local nursery.\n\nThe project was introduced through a Kakao Together campaign to help restore typhoon-damaged communities with 1,000 bamboo plants. A total of 3,432 people participated through direct donations and participation-based contributions. The fundraising phase is complete, and LINKIMPACT is now moving forward with the next stage of the project.\n\nThe first aim is to help restore vegetation by planting bamboo along damaged riverbanks. As it establishes roots and grows, bamboo can help hold soil in place and reduce erosion. Planting is one part of a restoration process that also requires care suited to local environmental conditions and plant survival.\n\nA second component is a small nursery that can grow future seedlings locally. These seedlings could replace plants that do not survive and support further restoration. The intention is to build a continuing cycle of planting, propagation and replanting, rather than rely on a single purchase of seedlings.\n\nLINKIMPACT’s goal reaches beyond the number of plants. It aims to create a foundation for residents and local partners to grow and care for seedlings together, allowing one contribution to support the next restoration effort. Building on the participation of 3,432 people, the project is moving into its next stage of work for nature and local communities.\n\nSource: https://together.kakao.com/fundraisings/139701/story",
    "image_key": "/activities/bamboo-campaign-2026/campaign-scene.jpg",
    "gallery_json": "[]",
    "category": "생태복원 · Ecological Restoration",
    "event_date": ""
  },
  {
    "marker": "[[INVISIBLE_LIFE_2026]]",
    "key": "content:invisible-life-2026:published:v1",
    "title_ko": "보이지 않던 생명과 마주하다: 세 번째 전시 《INVISIBLE LIFE — 보이지 않는 생명》",
    "title_en": "Encountering Overlooked Lives: Our Third Exhibition, INVISIBLE LIFE",
    "excerpt_ko": "링크임팩트의 세 번째 전시는 야생생물 사진과 관람객의 대화를 통해, 쉽게 지나쳤던 생명을 발견하고 공존의 의미를 돌아보는 시간을 마련했습니다.",
    "excerpt_en": "LINKIMPACT’s third exhibition brought wildlife photography and visitors’ conversations together to discover overlooked lives and reflect on coexistence.",
    "content_ko": "링크임팩트가 세 번째 전시 《INVISIBLE LIFE — 보이지 않는 생명》을 선보였습니다. 첫 번째 철새 기록전과 두 번째 해양생물 사진전에 이어, 이번 전시는 우리 곁에 있지만 쉽게 눈에 들어오지 않았던 생명에 시선을 건넸습니다.\n\n전시장 벽을 따라 펼쳐진 야생생물 사진은 한 생명의 표정과 몸짓, 주변 환경을 천천히 살펴보도록 이끌었습니다. 작은 새의 모습과 생물이 살아가는 장면을 가까이 들여다보는 경험은, 익숙한 풍경에도 우리가 알아채지 못한 삶이 있다는 사실을 떠올리게 했습니다.\n\n관람객들은 작품 앞에 머물며 사진을 살펴보고 서로의 생각을 나눴습니다. 함께 방문한 가족이 나란히 작품을 바라보고, 전시 안내 자료를 펼쳐 이야기를 이어가는 장면도 있었습니다. 사진으로 시작된 관심이 사람 사이의 질문과 대화로 이어지는 자리였습니다.\n\n‘보이지 않는 생명’이라는 제목은 존재하지 않는 생명이 아니라, 우리의 관심 밖에 머물러 온 생명을 돌아보게 합니다. 어떤 생물이 어디에서 어떻게 살아가는지 알아보는 일은, 그들이 살아갈 공간을 함께 생각하는 출발점이 될 수 있습니다.\n\n이번 전시는 생물다양성에 대한 관심을 발견과 기록, 공존과 참여로 연결하려는 링크임팩트의 활동과 맞닿아 있습니다. 일상에서 만난 생물을 관찰하고 기록하는 시민과학 플랫폼 네이처렌즈 역시, 한 사람의 작은 발견이 지역의 자연을 이해하는 경험으로 이어지기를 지향합니다.\n\n링크임팩트는 사진과 현장의 기록을 통해 생명의 이야기를 전하고, 더 많은 사람이 자연과의 관계를 돌아볼 수 있는 접점을 만들어가겠습니다. 전시에서 마주한 한 장면이 일상 속 생명을 다시 바라보는 계기가 되기를 바랍니다.",
    "content_en": "LINKIMPACT presented its third exhibition, INVISIBLE LIFE. Following its first exhibition documenting migratory birds and its second photography exhibition on marine life, this exhibition turned attention toward living beings that are close to us yet often escape notice.\n\nWildlife photographs displayed along the gallery walls invited visitors to look closely at an animal’s expression, movement and surroundings. Looking at small birds and scenes of life offered a reminder that even familiar landscapes contain lives we have yet to notice.\n\nVisitors paused before the works and exchanged their impressions. Families viewed the photographs together, while others continued their conversations over exhibition materials. An interest sparked by an image became an opportunity for questions and dialogue.\n\nThe title INVISIBLE LIFE asks us to consider lives that have remained outside our attention. Learning where and how other species live can be a starting point for thinking about the spaces they need to survive.\n\nThe exhibition connects with LINKIMPACT’s effort to turn an interest in biodiversity into discovery, documentation, coexistence and participation. NatureLens, its citizen science platform for observing and recording everyday encounters with living organisms, shares the aim of connecting individual discoveries with a deeper understanding of local nature.\n\nLINKIMPACT will continue sharing stories of life through photographs and field records, creating opportunities for more people to reflect on their relationship with nature. We hope a moment encountered in the gallery can inspire a renewed awareness of the lives around us.",
    "image_key": "/activities/invisible-life-2026/photo-01.webp",
    "gallery_json": "[\"/activities/invisible-life-2026/photo-02.webp\",\"/activities/invisible-life-2026/photo-03.webp\",\"/activities/invisible-life-2026/photo-04.webp\",\"/activities/invisible-life-2026/photo-05.webp\"]",
    "category": "생물다양성 · Biodiversity",
    "event_date": ""
  },
  {
    "marker": "[[GYEONGGI_FORUM_2026]]",
    "key": "content:gyeonggi-forum-2026:published:v1",
    "title_ko": "시민의 기록을 신뢰할 수 있는 데이터로: 네이처렌즈, 2026 경기생물다양성포럼 패널 참여",
    "title_en": "From Citizen Observations to Trusted Data: NatureLens Joins the 2026 Gyeonggi Biodiversity Forum Panel",
    "excerpt_ko": "킨텍스에서 열린 2026 경기생물다양성포럼에 시민과학 플랫폼 네이처렌즈가 패널로 참여해, 시민과학 데이터의 신뢰성과 활용을 논의했습니다.",
    "excerpt_en": "At KINTEX, citizen science platform NatureLens joined the 2026 Gyeonggi Biodiversity Forum panel to discuss the reliability and use of citizen science data.",
    "content_ko": "링크임팩트의 시민과학 플랫폼 네이처렌즈(NatureLens)가 2026년 11월 25일 경기도 고양시 킨텍스 제1전시장 212호에서 열린 ‘2026 경기생물다양성포럼’에 토론 패널로 참여했습니다. 경기도가 주최하고 경기환경에너지진흥원이 주관한 이번 포럼은 ‘발견하고, 기록하고, 함께 만드는 경기생물다양성’을 주제로 진행됐습니다.\n\n시민과학 기반 경기생물다양성탐사(LUCA)를 다룬 세션에서는 ‘시민과학 데이터의 신뢰성 확보 및 활용 방안’을 중심으로, 시민의 관찰을 생물다양성 이해와 보전에 연결하기 위한 과제를 함께 살폈습니다.\n\n네이처렌즈는 시민이 일상에서 발견한 생물을 촬영하고 기록하는 시민과학 플랫폼입니다. 시민의 관찰과 사진·위치·시점 기록에 AI 종 추정, 커뮤니티 검토, 전문가 검증을 단계적으로 연결해 개인의 발견을 지역 생물다양성을 이해하는 기록으로 축적하는 방향을 지향합니다.\n\n포럼을 준비하며 공유한 현장 경험에는 시니어 디지털 생활안전 교육에서의 생물 기록 체험, 지역 자원봉사 활동과 환경교육, 연구자와 함께한 탐사·동정 협력이 담겼습니다. 시민이 직접 관찰하고 질문하는 경험을 만드는 동시에, 행사 이후에도 기록을 이어갈 수 있는 참여 구조의 필요성을 짚었습니다.\n\n데이터의 신뢰성은 사진을 많이 모으는 것만으로 확보되지 않습니다. 촬영 거리와 각도·화질에 따른 AI 동정의 편차, 유사종 오인식, 전문가 검토의 확장성, 위치정보와 민감종 보호 등은 네이처렌즈가 운영 과정에서 마주한 과제입니다. AI의 추정을 확정된 동정과 구분하고, 시민·커뮤니티·전문가의 역할과 기록 활용 기준을 구체화하는 것이 중요합니다.\n\n이번 패널 참여는 시민의 작은 발견이 더 넓은 생물다양성 논의로 이어질 수 있음을 보여주는 계기가 됐습니다. 링크임팩트는 네이처렌즈를 통해 시민의 참여 경험과 기록의 신뢰성을 함께 발전시키며, 지역 단체와 연구자 등 다양한 주체와의 교류를 이어가겠습니다.\n\n네이처렌즈: https://naturelens.kr/",
    "content_en": "NatureLens, LINKIMPACT’s citizen science platform, participated as a discussion panelist at the 2026 Gyeonggi Biodiversity Forum on November 25, 2026, in Room 212 of KINTEX Exhibition Center 1 in Goyang, Gyeonggi Province. Hosted by Gyeonggi Province and organized by the Gyeonggi Environment and Energy Agency, the forum explored the theme of discovering, recording and shaping Gyeonggi’s biodiversity together.\n\nIn the session on citizen science-based biodiversity exploration in Gyeonggi (LUCA), the panel discussed how to ensure the reliability of citizen science data and put it to use, examining how citizen observations can contribute to understanding and conserving biodiversity.\n\nNatureLens enables citizens to photograph and record organisms they encounter in daily life. It aims to connect observations and records of photographs, locations and dates with AI-assisted species suggestions, community review and expert verification, helping individual discoveries contribute to an understanding of local biodiversity.\n\nField experiences shared in preparation for the forum included nature recording activities in senior digital safety education, local volunteering and environmental education, and field observation and identification with researchers. Alongside opportunities to observe and ask questions, these experiences highlighted the need to help participants continue recording after an event ends.\n\nCollecting more photographs alone does not ensure trustworthy data. Challenges encountered in operating NatureLens include variation in AI identification caused by distance, angle and image quality; confusion between similar species; the scalability of expert review; and protection of location information and sensitive species. Distinguishing AI suggestions from confirmed identifications and clarifying the roles of citizens, communities and experts are essential steps toward responsible data use.\n\nParticipating in the panel connected everyday discoveries with a wider conversation about biodiversity. Through NatureLens, LINKIMPACT will continue developing both the citizen participation experience and the reliability of records, while exchanging ideas with local organizations, researchers and other partners.\n\nNatureLens: https://naturelens.kr/",
    "image_key": "/activities/gyeonggi-forum-2026/cover.webp",
    "gallery_json": "[\"/activities/gyeonggi-forum-2026/panel.webp\"]",
    "category": "시민과학 · Citizen Science",
    "event_date": "2026-11-25"
  }
];

export function trimBambooContent(content:string,lang:'ko'|'en') {
 const removed=lang==='ko'
  ?['공개된 사업 계획에는','모금 완료는 복원 사업을 실행으로','이미지: 카카오같이가치 모금 페이지의 사업 사진 영역 캡처']
  :['The public plan covers seedlings,','Completing the fundraising phase marks','Image: Screenshot of the project photograph'];
 return content.split(/\n\s*\n/).filter(p=>!removed.some(prefix=>p.trim().startsWith(prefix))).join('\n\n')
  .replace('모금함 및 사업계획 확인:', '출처:')
  .replace('Campaign and project plan:', 'Source:');
}

async function trimPublishedBamboo(db:D1Database) {
 const key='content:bamboo-campaign-2026:editorial-trim:v2';
 if(await db.prepare('SELECT value FROM front_settings WHERE key=?').bind(key).first()) return;
 const row=await db.prepare("SELECT * FROM posts WHERE id=51 AND content_ko LIKE '%[[BAMBOO_CAMPAIGN_2026]]%'").first<{id:number;content_ko:string;content_en:string}>();
 if(!row) return;
 const now=new Date().toISOString();
 await db.batch([
  db.prepare('INSERT OR IGNORE INTO front_settings(key,value) SELECT ?,? WHERE NOT EXISTS(SELECT 1 FROM front_settings WHERE key=?)').bind(key+':backup',JSON.stringify(row),key),
  db.prepare('UPDATE posts SET content_ko=?,content_en=?,updated_at=? WHERE id=? AND NOT EXISTS(SELECT 1 FROM front_settings WHERE key=?)').bind(trimBambooContent(row.content_ko,'ko'),trimBambooContent(row.content_en,'en'),now,row.id,key),
  db.prepare('INSERT OR IGNORE INTO front_settings(key,value) VALUES(?,?)').bind(key,now),
 ]);
}

export async function reviseEditorialArticles(db:D1Database) {
 for(const a of editorialArticles.filter(x=>/GYEONGGI_FORUM|BAMBOO_CAMPAIGN/.test(x.marker))) {
  const key=a.key+':editorial-revision:20261222:v1';
  if(await db.prepare('SELECT value FROM front_settings WHERE key=?').bind(key).first()) continue;
  const row=await db.prepare('SELECT * FROM posts WHERE content_ko LIKE ?').bind('%'+a.marker+'%').first<{id:number}>();
  if(!row) continue;
  const now=new Date().toISOString();
  await db.batch([
   db.prepare('INSERT OR IGNORE INTO front_settings(key,value) SELECT ?,? WHERE NOT EXISTS(SELECT 1 FROM front_settings WHERE key=?)').bind(key+':backup',JSON.stringify(row),key),
   db.prepare('UPDATE posts SET content_ko=?,content_en=?,excerpt_ko=?,excerpt_en=?,image_key=?,updated_at=? WHERE id=? AND NOT EXISTS(SELECT 1 FROM front_settings WHERE key=?)').bind(a.marker+'\n'+a.content_ko,a.marker+'\n'+a.content_en,a.excerpt_ko,a.excerpt_en,a.image_key,now,row.id,key),
   db.prepare('INSERT OR IGNORE INTO front_settings(key,value) VALUES(?,?)').bind(key,now),
  ]);
 }
}

export async function retireExpiredNotices(db:D1Database) {
 const notices=[
  {id:25,title:'카카오 같이가치 모금 캠페인이 시작되었습니다'},
  {id:41,title:'[모집] 야생 친구를 찾습니다 — 추석 도시생태 탐사게임 & 네트워킹'},
 ];
 for(const notice of notices) {
  const key=`content:notice-${notice.id}:retired:20261222:v1`;
  if(await db.prepare('SELECT value FROM front_settings WHERE key=?').bind(key).first()) continue;
  const row=await db.prepare("SELECT * FROM posts WHERE id=? AND type='notice' AND title_ko=?").bind(notice.id,notice.title).first<{id:number}>();
  if(!row) continue;
  const now=new Date().toISOString();
  await db.batch([
   db.prepare('INSERT OR IGNORE INTO front_settings(key,value) SELECT ?,? WHERE NOT EXISTS(SELECT 1 FROM front_settings WHERE key=?)').bind(key+':backup',JSON.stringify(row),key),
   db.prepare("UPDATE posts SET status='draft',is_pinned=0,updated_at=? WHERE id=? AND type='notice' AND NOT EXISTS(SELECT 1 FROM front_settings WHERE key=?)").bind(now,row.id,key),
   db.prepare('INSERT OR IGNORE INTO front_settings(key,value) VALUES(?,?)').bind(key,now),
  ]);
 }
}

export async function publishEditorialArticles(db:D1Database) {
 for(const a of editorialArticles) {
  if(await db.prepare('SELECT value FROM front_settings WHERE key=?').bind(a.key).first()) continue;
  const now=new Date().toISOString();
  await db.batch([
   db.prepare(`INSERT INTO posts(type,title_ko,title_en,excerpt_ko,excerpt_en,content_ko,content_en,image_key,gallery_json,category,status,is_pinned,event_date,created_at,updated_at)
    SELECT 'activity',?,?,?,?,?,?,?,?,?,'published',0,?,?,?
    WHERE NOT EXISTS(SELECT 1 FROM front_settings WHERE key=?)
    AND NOT EXISTS(SELECT 1 FROM posts WHERE content_ko LIKE ? OR title_ko=?)`).bind(a.title_ko,a.title_en,a.excerpt_ko,a.excerpt_en,a.marker+'\n'+a.content_ko,a.marker+'\n'+a.content_en,a.image_key,a.gallery_json,a.category,a.event_date,now,now,a.key,'%'+a.marker+'%',a.title_ko),
   db.prepare('INSERT OR IGNORE INTO front_settings(key,value) SELECT ?,? WHERE EXISTS(SELECT 1 FROM posts WHERE content_ko LIKE ? OR title_ko=?)').bind(a.key,now,'%'+a.marker+'%',a.title_ko),
  ]);
 }
 await reviseEditorialArticles(db);
 await trimPublishedBamboo(db);
 await retireExpiredNotices(db);
}
