"use client";

import React, { useState } from "react";
import { ArrowUpRight, Gift, PackageCheck, Share2, Truck, RotateCcw, BadgePercent } from "lucide-react";
import { useStore } from "@/lib/store";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WishlistButton } from "@/components/ui/WishlistButton";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductOptions } from "@/components/product/ProductOptions";
import { ProductDeliveryEstimate } from "@/components/product/ProductDeliveryEstimate";
import { PdpSections } from "@/components/product/PdpSections";
import { TrustStrip } from "@/components/product/TrustStrip";
import { Reveal } from "@/components/motion/Reveal";
import { SizeGuideMount } from "@/components/product/SizeGuideMount";
import { StickyAddBar } from "@/components/product/StickyAddBar";
import { RecentlyViewed } from "@/components/product/RecentlyViewed";
import { TrackView } from "@/components/product/TrackView";
import { NotifyMe } from "@/components/product/NotifyMe";
import { formatPrice } from "@/lib/format";
import { isInStock } from "@/lib/inventory";
import { Product, Category, SubCategory, Brand, Collection } from "@/lib/types";
import { galleryViewLabel } from "@/lib/productPhotos";

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">{label}</span>
      <p className="text-sm text-ink/80 mt-1">{value}</p>
    </div>
  );
}

function ShareProduct({ product }: { product: Product }) {
  const [status,setStatus] = useState("");
  async function share() {
    const url = `https://bazzaro.in/product/${product.slug}/`;
    try {
      if(navigator.share) { await navigator.share({title:product.name,url}); return; }
      await navigator.clipboard.writeText(url); setStatus("Link copied");
    } catch(error) { if(error instanceof Error && error.name === "AbortError") return; setStatus(url); }
  }
  return <div className="relative"><button type="button" aria-label="Share product" onClick={share} className="grid size-9 place-items-center rounded-full border border-line bg-white text-ink hover:border-brand-cocoa focus-visible:ring-2 focus-visible:ring-brand"><Share2 size={16}/></button>{status&&<span role="status" className="absolute z-20 right-0 top-11 w-max max-w-[235px] break-all p-2 bg-white border border-line shadow-sm text-xs">{status}</span>}</div>;
}

function ProductBenefits() {
 return <section aria-label="Shopping benefits" className="pdp-benefits rounded-lg border border-line/70 p-3.5 sm:p-4">
  <h2 className="flex items-center gap-2 font-sans text-sm font-bold tracking-wide px-3 py-2 bg-white rounded-full border border-line/70 text-brand-cocoa"><BadgePercent size={17}/> Offers &amp; benefits</h2>
  <div className="grid grid-cols-2 gap-3 mt-3">
   <Link href="/shipping/" className="group flex flex-col items-start gap-1 rounded-md bg-white px-3 py-3 border border-line/70 hover:border-brand-cocoa transition-colors motion-reduce:transition-none"><Truck className="text-brand-cocoa" size={20}/><span className="font-semibold text-base leading-tight">Free delivery</span><span className="text-xs text-muted leading-relaxed">On orders above ₹999; ₹99 otherwise.</span><span className="inline-flex items-center gap-1 mt-1 text-[11px] font-semibold text-brand-cocoa">Delivery details <ArrowUpRight size={12}/></span></Link>
   <Link href="/shipping/" className="group flex flex-col items-start gap-1 rounded-md bg-white px-3 py-3 border border-line/70 hover:border-brand-cocoa transition-colors motion-reduce:transition-none"><RotateCcw className="text-brand-cocoa" size={20}/><span className="font-semibold text-base leading-tight">7-day exchange</span><span className="text-xs text-muted leading-relaxed">Exchange or store credit on eligible items.</span><span className="inline-flex items-center gap-1 mt-1 text-[11px] font-semibold text-brand-cocoa">View policy <ArrowUpRight size={12}/></span></Link>
  </div>
 </section>;
}

function PairingPanel({ product, items, images }: {product:Product;items:Product[];images:Record<string,string|null>}) {
 const [selected,setSelected]=useState<string[]>([]);
 const {cart,addToCart,openCart}=useStore();
 const choices=items.filter(p=>p.slug!==product.slug&&images[p.slug]).slice(0,2);
 if(!choices.length)return null;
 const canAdd=(p:Product)=>p.copyReviewStatus!=="image-mismatch"&&isInStock(p)&&p.colors.length<=1&&p.sizes.length<=1&&(p.stock??0)>cart.filter(i=>i.productSlug===p.slug).reduce((sum,i)=>sum+i.qty,0);
 const active=choices.filter(p=>selected.includes(p.slug)&&canAdd(p));
 const toggle=(slug:string)=>setSelected(old=>old.includes(slug)?old.filter(v=>v!==slug):[...old,slug]);
 function add(){for(const p of active)addToCart({productSlug:p.slug,name:p.name,price:p.price,currency:p.currency,imageSrc:images[p.slug]??undefined,size:p.sizes[0],color:p.colors[0]});if(active.length){setSelected([]);openCart();}}
 return <section aria-label="Pair it with" className="space-y-3">
   <div className="flex gap-2 items-center"><h2 className="font-sans font-bold text-sm uppercase tracking-[.08em]">Pair it with</h2><span className="flex-1 h-px bg-line" /></div>
   {choices.map(p=><div key={p.slug} className="flex gap-3 rounded-md border border-line/80 bg-white p-2.5 items-center"><Link href={`/product/${p.slug}/`} className="shrink-0 relative w-20 h-20 rounded overflow-hidden bg-canvas"><img src={images[p.slug]??""} alt={p.name} className="w-full h-full object-contain" loading="lazy"/></Link><div className="flex-1 min-w-0"><Link className="font-semibold text-sm hover:underline" href={`/product/${p.slug}/`}>{p.name}</Link><p className="mt-1 font-bold text-brand-cocoa text-sm">{formatPrice(p.price,p.currency)}</p><p className="text-[10px] text-muted">{galleryViewLabel(p.slug,images[p.slug]??"")}</p></div>{canAdd(p)?<label className="flex items-center gap-1.5 cursor-pointer text-xs shrink-0"><input type="checkbox" className="size-4 accent-[var(--brand-cocoa)]" checked={selected.includes(p.slug)} onChange={()=>toggle(p.slug)} aria-label={`Select ${p.name} for your bag`}/><span className="sr-only">Select</span></label>:<Link href={`/product/${p.slug}/`} aria-label={`View ${p.name}`} className="text-brand-cocoa"><ArrowUpRight size={18}/></Link>}</div>)}
   <div className="flex items-center justify-between gap-3 text-xs text-muted"><span>{active.length} selected · <strong className="text-sm text-ink">{formatPrice(active.reduce((sum,p)=>sum+p.price,0),product.currency)}</strong></span><button type="button" onClick={add} disabled={!active.length} className="px-3 py-2 rounded-md border border-brand-cocoa font-semibold text-brand-cocoa disabled:opacity-40 hover:bg-brand-tint transition-colors">Add selected to bag</button></div>
 </section>;
}

export function ProductPageView({
  product,
  category,
  subCategory,
  brand,
  related,
  galleryImages,
  allProducts = [],
  recentImageSrcBySlug = {},
  dimensions,
  sizing,
  productCollections,
  bestFor = [],
  breadcrumbItems,
}: {
  product: Product;
  category?: Category | null;
  subCategory?: SubCategory | null;
  brand?: Brand | null;
  related: Product[];
  galleryImages: string[];
  allProducts?: Product[];
  recentImageSrcBySlug?: Record<string, string | null>;
  dimensions: string | null;
  sizing: string;
  productCollections: Collection[];
  bestFor?: string[];
  breadcrumbItems: { label: string; href?: string }[];
}) {
  return (
    <div className="w-full bg-canvas text-ink py-4 md:py-7">
      <Container className="max-w-[1440px]">
        <div className="hidden sm:block"><Breadcrumbs items={breadcrumbItems.slice(0, -1)} /></div>
        <div className="grid lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] gap-6 lg:gap-12 xl:gap-16 mt-3 md:mt-5 pdp-enter items-start">
          <div className="lg:sticky lg:top-24 self-start min-w-0"><ProductGallery product={product} images={galleryImages}/></div>
          <div className="min-w-0 space-y-5 md:space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[.15em] text-brand-cocoa uppercase">BAZZARO</p>
              <div className="flex items-start gap-3 justify-between"><h1 className="font-sans font-extrabold text-[clamp(1.45rem,2.55vw,2.25rem)] leading-tight tracking-tight uppercase text-ink">{product.name}</h1><WishlistButton slug={product.slug} className="shrink-0 border border-line bg-white hover:border-brand-cocoa transition-colors"/></div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                {product.compareAtPrice&&product.compareAtPrice>product.price&&<span className="font-sans text-sm text-muted line-through"><span className="sr-only">MRP </span>{formatPrice(product.compareAtPrice,product.currency)}</span>}
                <span className="font-sans text-[1.75rem] font-extrabold tracking-tight text-ink">{formatPrice(product.price,product.currency)}</span>
                {product.compareAtPrice&&product.compareAtPrice>product.price&&<span className="rounded bg-white border border-line px-2.5 py-1.5 text-xs font-bold text-brand-cocoa">Save {Math.round((product.compareAtPrice-product.price)/product.compareAtPrice*100)}%</span>}
                <ShareProduct product={product}/>
              </div>
              <p className="text-xs text-muted">Inclusive of all taxes · Shipping calculated as per delivery policy</p>
            </div>
            <ProductBenefits/>
            <Link href={`/corporate-gifting/`} className="group flex items-center justify-between gap-3 p-3.5 rounded-md bg-white border border-line/70 hover:border-brand-cocoa transition-colors">
              <span className="flex items-center gap-3"><Gift className="shrink-0 text-brand-cocoa" size={23}/><span><strong className="block text-sm font-semibold text-brand-cocoa uppercase">Shopping for a gift?</strong><span className="block text-xs text-muted mt-0.5">Explore gifting options and enquire about packaging.</span></span></span><ArrowUpRight size={18} className="text-brand-cocoa shrink-0"/>
            </Link>
            <div id="pdp-purchase" className="border-y border-line/70"><ProductOptions key={product.slug} product={product} image={galleryImages[0]}/></div>
            {!isInStock(product)&&<NotifyMe productSlug={product.slug} productName={product.name}/>}
            {product.sizes.length>1&&<SizeGuideMount product={product}/>}
            <ProductDeliveryEstimate product={product}/>
            <PairingPanel product={product} items={[...new Map([...related,...allProducts.filter(p=>p.categorySlug===product.categorySlug)].map(p=>[p.slug,p])).values()]} images={recentImageSrcBySlug}/>
            <div className="rounded-md border border-line/80 bg-white p-4 md:p-5">
              <h2 className="flex items-center gap-2 font-sans font-bold text-base"><PackageCheck size={18} className="text-brand-cocoa"/> About the product</h2>
              <div className="grid grid-cols-2 gap-x-5 gap-y-4 mt-4"><Fact label="Core material" value={product.material ?? "Composition pending verification"}/><Fact label="Dimensions" value={dimensions??product.dimensions??"See product details"}/><Fact label="Size" value={sizing}/><Fact label="Colour" value={product.colors.join(", ")}/></div>
              {productCollections.length>0&&<p className="pt-4 text-xs text-muted">Collection: <Link href={`/collection/${productCollections[0].slug}/`} className="text-brand-cocoa underline">{productCollections[0].name}</Link></p>}
            </div>
            <PdpSections product={product}/>
            <TrustStrip/>
          </div>
        </div>
        {galleryImages.length>2&&<section className="mt-14 md:mt-20 border-y border-line/70 py-8 md:py-10"><div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p className="micro-label text-brand-cocoa">BAZZARO · PRODUCT IN FOCUS</p><h2 className="font-sans font-bold text-2xl md:text-3xl mt-2">A closer look</h2></div><p className="text-xs text-muted">Compare the complete product views before choosing.</p></div><div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">{galleryImages.slice(1,4).map((src,index)=><figure key={src} className="min-w-0"><div className="aspect-square bg-white p-2 rounded-md border border-line/60"><img src={src} alt={`${product.name}, additional catalogue view ${index+2}`} loading="lazy" decoding="async" className="h-full w-full object-contain"/></div><figcaption className="text-xs text-muted mt-2">{galleryViewLabel(product.slug,src)}</figcaption></figure>)}</div></section>}

        {/* Explore category / style */}
        {(category || subCategory) && (
          <div className="flex flex-wrap gap-x-8 gap-y-3 mt-12 pt-8 border-t border-line/60">
            {category && (
              <Link
                href={`/category/${category.slug}/`}
                className="micro-label text-muted hover:text-brand-cocoa transition-colors"
              >
                Explore all {category.name} →
              </Link>
            )}
            {subCategory && (
              <Link
                href={`/category/${product.categorySlug}/${product.subCategorySlug}/`}
                className="micro-label text-muted hover:text-brand-cocoa transition-colors"
              >
                All {subCategory.name} →
              </Link>
            )}
          </div>
        )}

        {related.length > 0 && (
          <div className="mt-16 md:mt-24">
            <Reveal>
              <div className="flex items-center gap-2 mb-6">
                
                <h2 className="font-sans text-2xl sm:text-3xl text-ink font-extrabold tracking-tight">
                  Recommended picks
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <ProductGrid products={related.slice(0, 4)} />
            </Reveal>
          </div>
        )}

        <section className="mt-12 md:mt-16 py-6 border-t border-line/70"><h2 className="font-sans text-xl font-bold">Customer reviews</h2><p className="text-sm text-muted mt-2">Verified customer reviews are not displayed yet.</p></section>
        <RecentlyViewed
          products={allProducts}
          currentSlug={product.slug}
          imageSrcBySlug={recentImageSrcBySlug}
        />
        <TrackView slug={product.slug} price={product.price} />
        <StickyAddBar product={product} image={galleryImages[0]} />
      </Container>
    </div>
  );
}
