const publicationKey = 'content:volun-together:additional-photos:v1';
const additionalPhotos = [
 '/activities/volun-together/img_9873.webp',
 '/activities/volun-together/img_9945.webp',
 '/activities/volun-together/vtf-136.webp',
];

export function mergeVolunPhotos(imageKey: unknown, galleryJson: unknown): string[] {
 const current: string[] = JSON.parse(typeof galleryJson === 'string' ? galleryJson : '[]');
 if (!Array.isArray(current) || current.some(p=>typeof p!=='string')) throw new Error('Invalid existing activity gallery');
 // IMG_9965 is already published as 02.webp; retain its original URL and order.
 if (!current.includes('/activities/volunteer-festival/02.webp')) throw new Error('Existing IMG_9965 photo could not be verified');
 return [...new Set([...current,...additionalPhotos])].filter(src=>src!==imageKey);
}

/** Publish only additional photos once, preserving all text, metadata and later admin edits. */
export async function publishVolunTogether(db: D1Database) {
 if (await db.prepare('SELECT value FROM front_settings WHERE key=?').bind(publicationKey).first()) return;
 const prior = await db.prepare("SELECT * FROM posts WHERE id=22 AND type='activity' AND title_ko LIKE '%볼런%'").first<Record<string, unknown>>();
 if (!prior) return;
 const gallery=mergeVolunPhotos(prior.image_key,prior.gallery_json);
 const now = new Date().toISOString();
 await db.batch([
  db.prepare('INSERT OR IGNORE INTO front_settings(key,value) VALUES(?,?)').bind(publicationKey+':backup',JSON.stringify(prior)),
  db.prepare(`UPDATE posts SET gallery_json=?,updated_at=? WHERE id=22 AND type='activity'
   AND NOT EXISTS(SELECT 1 FROM front_settings WHERE key=?)`).bind(JSON.stringify(gallery),now,publicationKey),
  db.prepare('INSERT OR IGNORE INTO front_settings(key,value) VALUES(?,?)').bind(publicationKey,now),
 ]);
}
