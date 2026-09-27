"use client";

const KEY = "bazzaro-recently-viewed-v1";
const MAX = 8;

function readSlugs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function writeSlugs(slugs: string[]) {
  if (typeof window === "undefined") return;
  try {
    if (slugs.length === 0) {
      window.localStorage.removeItem(KEY);
    } else {
      window.localStorage.setItem(KEY, JSON.stringify(slugs));
    }
  } catch {
    /* storage full or unavailable — keep in-memory */
  }
}

export function trackRecentView(slug: string) {
  const slugs = readSlugs().filter((s) => s !== slug);
  slugs.unshift(slug);
  if (slugs.length > MAX) slugs.length = MAX;
  writeSlugs(slugs);
}

export function readRecentViews(): string[] {
  return readSlugs();
}
