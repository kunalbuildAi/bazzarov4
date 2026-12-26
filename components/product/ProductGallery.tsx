"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/cn";
import { galleryViewLabel } from "@/lib/productPhotos";

export function ProductGallery({ product, images = [] }: { product: Product; images?: string[] }) {
  const shots = images.map((src, i) => ({ src, label: src === product.primaryImagePath && product.primaryImageAlt ? product.primaryImageAlt : `${product.name}, view ${i + 1}`, caption: galleryViewLabel(product.slug, src) }));
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [zoom, setZoom] = useState(1);
  const start = useRef<number | null>(null);
  const expand = useRef<HTMLButtonElement>(null);
  const thumbnailRail = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const bounded = Math.min(active, Math.max(0, shots.length - 1));
  const select = useCallback((index: number) => { setActive(Math.max(0, Math.min(shots.length - 1, index))); setZoom(1); }, [shots.length]);
  const dismiss = useCallback(() => { setLightbox(false); setZoom(1); expand.current?.focus(); }, []);
  useEffect(() => {
    if (!lightbox) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    close.current?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
      if (event.key === "ArrowLeft") select(bounded - 1);
      if (event.key === "ArrowRight") select(bounded + 1);
    };
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", key); };
  }, [lightbox, bounded, select, dismiss]);
  useEffect(() => {
    const rail=thumbnailRail.current;
    const item=rail?.children[bounded] as HTMLElement | undefined;
    if (!rail || !item) return;
    if (getComputedStyle(rail).flexDirection === "column") {
      if(item.offsetTop<rail.scrollTop) rail.scrollTop=item.offsetTop;
      else if(item.offsetTop+item.offsetHeight>rail.scrollTop+rail.clientHeight) rail.scrollTop=item.offsetTop+item.offsetHeight-rail.clientHeight;
    } else {
      if(item.offsetLeft<rail.scrollLeft) rail.scrollLeft=item.offsetLeft;
      else if(item.offsetLeft+item.offsetWidth>rail.scrollLeft+rail.clientWidth) rail.scrollLeft=item.offsetLeft+item.offsetWidth-rail.clientWidth;
    }
  },[bounded]);
  if (!shots.length || product.copyReviewStatus === "image-mismatch") return <div className="grid aspect-square place-items-center rounded-brand bg-sand p-8 text-center text-muted">Product imagery is being verified.</div>;
  const shot = shots[bounded];
  const arrowClass = "grid size-9 place-items-center rounded-full border border-white/70 bg-white/95 text-ink shadow-sm transition hover:bg-sand disabled:opacity-35 motion-reduce:transition-none";
  return <section aria-label="Product photo gallery" className="w-full min-w-0 self-start">
    <div className="grid min-w-0 gap-3 lg:grid-cols-[80px_minmax(0,1fr)] lg:gap-4 xl:grid-cols-[92px_minmax(0,1fr)]">
      <div className="relative aspect-square min-w-0 overflow-hidden rounded-2xl bg-white lg:col-start-2 lg:row-start-1 ring-1 ring-inset ring-black/5" onTouchStart={e=>{start.current=e.touches[0].clientX;}} onTouchEnd={e=>{if(start.current===null)return; const delta=e.changedTouches[0].clientX-start.current; if(Math.abs(delta)>45)select(bounded+(delta<0?1:-1));start.current=null;}}>
        <button type="button" ref={expand} aria-label="Expand image" onClick={()=>setLightbox(true)} className="absolute inset-0 group cursor-zoom-in w-full h-full focus-visible:ring-2 focus-visible:ring-brand">
          <img key={shot.src} src={shot.src} alt={shot.label} loading="eager" decoding="async" className="h-full w-full object-contain pdp-image-enter" />
          <span className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white/95 text-ink shadow-sm ring-1 ring-black/5"><Maximize2 size={17}/></span>
        </button>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span aria-live="polite" className="rounded-full bg-white/95 px-3 py-2 text-[11px] font-medium tabular-nums text-ink shadow-sm ring-1 ring-black/5">{String(bounded+1).padStart(2,"0")} / {String(shots.length).padStart(2,"0")}</span>
          {shots.length>1 && <div className="flex gap-1.5 pointer-events-auto"><button type="button" onClick={()=>select(bounded-1)} disabled={bounded===0} aria-label="Previous image" className={arrowClass}><ChevronLeft size={19}/></button><button type="button" onClick={()=>select(bounded+1)} disabled={bounded===shots.length-1} aria-label="Next image" className={arrowClass}><ChevronRight size={19}/></button></div>}
        </div>
      </div>
      <div className="relative min-w-0 lg:row-start-1 lg:col-start-1">
        <div ref={thumbnailRail} className="relative flex gap-2.5 overflow-x-auto p-[2px] pb-2 scroll-smooth lg:absolute lg:inset-0 lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto lg:pb-[2px] lg:pr-2 motion-reduce:scroll-auto [scrollbar-width:thin] [scrollbar-color:#ccbbae_transparent]" aria-label="All product views">
          {shots.map((item,i)=><button type="button" key={item.src} onClick={()=>select(i)} aria-label={`Go to slide ${i+1}: ${item.caption}`} aria-pressed={i===bounded} className={cn("relative shrink-0 size-[76px] rounded-xl bg-white p-0.5 overflow-hidden ring-1 ring-inset transition-all motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cocoa lg:size-auto lg:w-full lg:aspect-square",i===bounded?"ring-2 ring-brand-cocoa":"ring-black/7 hover:ring-brand-cocoa/50")}><img src={item.src} alt={item.label} loading="lazy" decoding="async" className="h-full w-full object-contain rounded-[10px]"/></button>)}
        </div>
      </div>
      <div className="flex justify-between items-center gap-3 px-0.5 text-[11px] text-muted lg:col-start-2" aria-live="polite"><span>{shot.caption}</span><span className="hidden sm:inline">Click image to zoom</span></div>
    </div>
    {lightbox&&<div role="dialog" aria-modal="true" aria-label="High-resolution image viewer" className="fixed inset-0 z-[120] flex flex-col bg-black/95 text-white p-4" onClick={dismiss}>
      <div className="flex items-center justify-between gap-3 pb-4" onClick={e=>e.stopPropagation()}><span className="text-sm">{bounded+1} / {shots.length} ┬À {shot.caption}</span><div className="flex items-center gap-3"><button type="button" aria-label="Zoom out" disabled={zoom<=1} onClick={()=>setZoom(z=>Math.max(1,z-.5))}><ZoomOut/></button><button type="button" aria-label="Zoom in" disabled={zoom>=3} onClick={()=>setZoom(z=>Math.min(3,z+.5))}><ZoomIn/></button><button type="button" ref={close} aria-label="Close fullscreen lightbox" onClick={dismiss}><X/></button></div></div>
      <div className="relative flex-1 min-h-0 overflow-auto grid place-items-center" onClick={e=>e.stopPropagation()}><img src={shot.src} alt={shot.label} className="max-h-[80vh] max-w-full object-contain" style={{transform:`scale(${zoom})`}}/><button type="button" aria-label="Previous image" onClick={()=>select(bounded-1)} disabled={bounded===0} className="absolute left-1 top-1/2 rounded-full bg-black/50 p-3 disabled:opacity-30"><ChevronLeft/></button><button type="button" aria-label="Next image" onClick={()=>select(bounded+1)} disabled={bounded===shots.length-1} className="absolute right-1 top-1/2 rounded-full bg-black/50 p-3 disabled:opacity-30"><ChevronRight/></button></div>
    </div>}
  </section>;
}
