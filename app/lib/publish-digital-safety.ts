import { updateSafetyMedia } from "./publish-activity-updates";

export const digitalSafetyArticle = {
  "type": "activity",
  "title_ko": "함께 배우고, 스스로 사용하는 일상: 시니어 디지털 생활안전 교육",
  "title_en": "Learning Together for Everyday Independence: Digital Skills and Safety for Seniors",
  "excerpt_ko": "성산1동 주민센터에서 스마트폰·키오스크·코레일톡 활용과 보이스피싱 예방을 함께 배우며, 어르신의 안전하고 주체적인 디지털 일상을 지원했습니다.",
  "excerpt_en": "At the Seongsan 1-dong Community Service Center, practical smartphone, kiosk and KorailTalk learning combined with scam awareness to support safer, more independent digital daily life for older adults.",
  "content_ko": "[[DIGITAL_SAFETY_2026]]\n링크임팩트는 서울시자원봉사센터, 성산1동자원봉사캠프와 함께 2026년 시니어 디지털 생활안전 교육을 진행했습니다. 성산1동 주민센터에서 마련된 교육은 8월 31일과 9월 9일 두 차례 일정으로 구성됐으며, 어르신들이 생활 속 디지털 서비스를 이해하고 안전하게 활용할 수 있도록 돕는 데 초점을 맞췄습니다.\n\n스마트폰과 무인 단말기가 일상에 자리 잡으면서 교통편을 예약하거나 생활 서비스를 이용하는 과정에도 디지털 기기 사용이 필요해졌습니다. 이번 교육은 기기의 기능을 설명하는 데서 한 걸음 더 나아가, 참여자가 자신의 속도로 화면을 살펴보고 일상에 필요한 절차를 익힐 수 있도록 준비했습니다.\n\n교육 내용은 스마트폰 기본 사용과 생활 앱 활용, 키오스크 체험, 기차표 예매와 같은 실생활 과제로 구성했습니다. 코레일톡 안내 자료는 출발역과 도착역 선택부터 날짜·인원·열차·좌석 확인, 결제와 예매한 승차권 확인까지 짧은 설명과 큰 화면으로 단계별 과정을 안내합니다. 복잡하게 느껴질 수 있는 절차를 나눠 살펴보며 각 단계에서 확인해야 할 정보를 짚었습니다.\n\n편리하게 사용하는 방법과 함께 안전하게 판단하는 방법도 다뤘습니다. 보이스피싱과 스미싱, 개인정보 유출 방지 사례를 교육 내용에 포함해, 디지털 서비스를 이용할 때 낯선 연락이나 정보 입력 요청을 주의 깊게 살펴보는 것이 중요하다는 점을 전달했습니다. 사용 능력과 위험을 알아보는 힘을 함께 기르는 생활안전 교육입니다.\n\n활동 현장에서는 교육 화면과 자료를 함께 보며 설명을 듣고, 자원봉사자들이 참여자 가까이에서 기기 사용을 안내했습니다. 혼자서는 질문하기 어려웠던 부분을 묻고 같은 과정을 다시 살펴볼 수 있도록 사람과 사람 사이의 도움을 연결했습니다.\n\n링크임팩트는 디지털 기술이 누군가에게 새로운 문턱이 되지 않고 일상의 선택을 넓히는 도구가 되기를 바랍니다. 함께 배우고 반복해서 익히는 경험을 통해 세대 간의 거리를 좁히고, 누구도 소외되지 않는 디지털 일상을 만드는 데 기여하고자 합니다.",
  "content_en": "[[DIGITAL_SAFETY_2026]]\nLINKIMPACT worked with the Seoul Volunteer Center and the Seongsan 1-dong Volunteer Camp to deliver a senior digital literacy and everyday safety program in 2026. Held at the Seongsan 1-dong Community Service Center, the program was organized around two sessions on August 31 and September 9, helping older adults understand and safely use digital services in daily life.\n\nAs smartphones and self-service terminals become part of everyday life, tasks such as booking transport and accessing local services increasingly require digital skills. The program went beyond explaining device features: it was designed to let participants examine screens at their own pace and learn the steps needed for practical, everyday tasks.\n\nThe curriculum covered basic smartphone use, everyday apps, self-service kiosk activities and train ticket booking. The KorailTalk guide breaks the process into short explanations and large-screen instructions, from choosing departure and arrival stations to checking dates, passengers, trains and seats, proceeding to payment and finding a purchased ticket. Dividing a complex process into smaller steps helped make the information to check at each stage clearer.\n\nThe program also addressed how to make safer decisions when using digital services. Voice phishing, text-message scams and examples of personal information leaks were included, emphasizing the importance of carefully examining unfamiliar calls, messages and requests to enter information. Digital skills and the ability to recognize risks were treated as complementary aspects of everyday safety.\n\nDuring the activities, participants followed explanations using presentation screens and learning materials, while volunteers stayed nearby to guide device use. This person-to-person support gave participants space to ask questions and review the same steps again when needed.\n\nLINKIMPACT hopes digital technology can expand people's everyday choices rather than create another barrier. By supporting opportunities to learn together and practice repeatedly, it aims to help bridge generational gaps and make digital daily life more inclusive.",
  "image_key": "/activities/digital-safety-2026/cover.webp",
  "gallery_json": "[\"/activities/digital-safety-2026/session.webp\",\"/activities/digital-safety-2026/practice.webp\",\"/activities/digital-safety-2026/community.webp\"]",
  "category": "디지털 포용 · Digital Inclusion",
  "status": "published",
  "is_pinned": 0,
  "event_date": "2026-08-31"
};

const key='content:digital-safety-2026:published:v1';
const relatedCondition=`status='published' AND (
 title_ko LIKE '%디지털%안전%' OR title_ko LIKE '%시니어%교육%' OR title_ko LIKE '%보이스피싱%'
 OR content_ko LIKE '%디지털 생활안전%' OR content_ko LIKE '%DIGITAL_SAFETY_2026%'
 OR LOWER(title_en) LIKE '%digital%safety%' OR LOWER(title_en) LIKE '%digital%senior%'
)`;

/** Insert only when no related published article exists; never overwrite an existing post. */
export async function publishDigitalSafety(db:D1Database) {
 await updateSafetyMedia(db);
 if(await db.prepare('SELECT value FROM front_settings WHERE key=?').bind(key).first()) return;
 if(await db.prepare('SELECT id FROM posts WHERE '+relatedCondition+' LIMIT 1').first()) return;
 const a=digitalSafetyArticle,now=new Date().toISOString();
 await db.batch([
  db.prepare(`INSERT INTO posts(type,title_ko,title_en,excerpt_ko,excerpt_en,content_ko,content_en,image_key,gallery_json,category,status,is_pinned,event_date,created_at,updated_at)
   SELECT ?,?,?,?,?,?,?,?,?,?,?,?,?,?,?
   WHERE NOT EXISTS(SELECT 1 FROM front_settings WHERE key=?)
   AND NOT EXISTS(SELECT 1 FROM posts WHERE ${relatedCondition})`).bind(
   a.type,a.title_ko,a.title_en,a.excerpt_ko,a.excerpt_en,a.content_ko,a.content_en,a.image_key,a.gallery_json,a.category,a.status,a.is_pinned,a.event_date,now,now,key),
  db.prepare("INSERT OR IGNORE INTO front_settings(key,value) SELECT ?,? WHERE EXISTS(SELECT 1 FROM posts WHERE content_ko LIKE ?)").bind(key,now,'%DIGITAL_SAFETY_2026%'),
 ]);
}
