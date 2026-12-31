import type { Guide } from "@/lib/types";
import { legacyGuideMeta } from "@/lib/data/legacyGuideExpansion";
import { morningJournalMeta } from "@/lib/data/journalMorning";

export function journalMorningFaq(guide: Guide) {
  if (!morningJournalMeta[guide.slug] && !legacyGuideMeta[guide.slug]) return null;
  const start = guide.content.findIndex(p => /^##\s+frequently asked questions/i.test(p));
  if (start === -1) return null;
  const entries: {name:string;answer:string}[] = [];
  for (const p of guide.content.slice(start + 1)) {
    if (p.startsWith("## ")) break;
    if (p.startsWith("### ")) entries.push({name:p.slice(4),answer:""});
    else if (entries.length) entries[entries.length-1].answer += (entries[entries.length-1].answer ? " " : "") + p.replace(/\[([^\]]+)\]\([^)]+\)/g,"$1").replace(/\*\*/g,"");
  }
  if (entries.filter(e=>e.answer).length < 2) return null;
  return {"@context":"https://schema.org","@type":"FAQPage",mainEntity:entries.filter(e=>e.answer).map(e=>({"@type":"Question",name:e.name,acceptedAnswer:{"@type":"Answer",text:e.answer}}))};
}
