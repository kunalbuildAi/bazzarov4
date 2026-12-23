import type { Guide } from "./types";

// The lightweight WordPress adapter returns published editorial text only.
// Reject a malformed response instead of emitting broken or arbitrary routes.
export function validatedPublishedGuides(value: unknown): Guide[] | null {
  if (!Array.isArray(value) || value.length > 500) return null;
  const seen = new Set<string>();
  const guides: Guide[] = [];
  for (const row of value) {
    if (!row || typeof row !== "object") return null;
    const { slug, title, excerpt, content, category, publishedAt, readTime } = row;
    if (typeof slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 100 || seen.has(slug)) return null;
    if ([title,excerpt,category,readTime].some(v => typeof v !== "string" || !v.trim() || v.length > 1000)) return null;
    if (typeof publishedAt !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(publishedAt) || !Number.isFinite(Date.parse(publishedAt)) || new Date(publishedAt).toISOString().slice(0,10) !== publishedAt) return null;
    if (!Array.isArray(content) || content.length < 1 || content.length > 100 || content.some(v => typeof v !== "string" || !v.trim() || v.length > 20000)) return null;
    seen.add(slug);
    guides.push({slug,title,excerpt,content,category,publishedAt,readTime});
  }
  return guides;
}

// Known legacy articles occasionally return stale, stronger marketing claims from
// WordPress. Keep their reviewed editorial version until the CMS copy is corrected;
// new or updated articles without these terms still sync normally.
export function preferReviewedGuide(remote: Guide, reviewed?: Guide): Guide {
  const legacyClaim = /waterproof|sweatproof|nickel.free|hypoallergenic|zero green skin/i;
  if (!reviewed || reviewed.slug !== remote.slug ||
      !legacyClaim.test([remote.title, remote.excerpt, ...remote.content].join(" "))) return remote;
  return { ...reviewed, publishedAt: remote.publishedAt };
}
