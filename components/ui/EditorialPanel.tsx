import { releasedPhoto } from "@/lib/productPhotos";
/** Typography-only editorial artwork. Decorative, not a product image. */
export function EditorialPanel({ label, title, tone = "light", photoSlug }: { label: string; title: string; tone?: "light" | "dark"; photoSlug?: string }) {
  const photo = photoSlug ? releasedPhoto(photoSlug) : undefined;
  if (photo) return <figure className="absolute inset-0 m-0 flex items-center justify-center bg-white">
    <img src={photo.primary} alt={photo.alt} width="1120" height="1493" className="h-full w-full object-contain" loading="lazy" />
    {photo.isStudio && <figcaption className="absolute left-2 bottom-2 rounded bg-white/90 px-2 py-1 text-[10px] text-muted">AI-assisted studio view</figcaption>}
  </figure>;
  const dark = tone === "dark";
  return (
    <div aria-hidden="true" className={`absolute inset-0 isolate overflow-hidden flex flex-col items-center justify-center p-7 text-center ${dark ? "bg-ink text-ivory" : "bg-sand text-ink"}`}>
      <div className={`absolute inset-3 sm:inset-5 border ${dark ? "border-white/20" : "border-ink/20"}`} />
      <span className={`font-sans text-[10px] uppercase tracking-[0.25em] ${dark ? "text-ivory/70" : "text-muted"}`}>{label}</span>
      <span className="font-serif max-w-[16ch] text-[clamp(1.7rem,3vw,3.7rem)] leading-[1.03] font-medium mt-4">{title}</span>
      <span className={`mt-5 block w-8 border-t ${dark ? "border-white/40" : "border-ink/35"}`} />
      <span className={`mt-4 font-sans text-[10px] uppercase tracking-[0.28em] ${dark ? "text-ivory/70" : "text-muted"}`}>BAZZARO</span>
    </div>
  );
}
