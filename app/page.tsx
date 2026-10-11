import { AtelierHero } from "@/components/home/AtelierHero";
import { ShopTheEdit } from "@/components/home/ShopTheEdit";
import { CurrentObsessions } from "@/components/home/CurrentObsessions";
import { JewelleryEditorial } from "@/components/home/JewelleryEditorial";
import { ToteBagsEditorial } from "@/components/home/ToteBagsEditorial";
import { TheMoment } from "@/components/home/TheMoment";
import { CorporateGifting } from "@/components/home/CorporateGifting";

export default function Home() {
  return (
    <div className="w-full flex flex-col bg-canvas text-ink overflow-x-hidden">
      {/* CHAPTER 01: HERO VIEWPORT */}
      <AtelierHero />

      {/* CHAPTER 02: SHOP THE EDIT (PORTFOLIOS & DIRECTORY) */}
      <ShopTheEdit />

      {/* CHAPTER 03: THE CURRENT OBSESSION (OBJECTS IN ROTATION) */}
      <CurrentObsessions />

      {/* CHAPTER 04: JEWELLERY AS EDITORIAL */}
      <JewelleryEditorial />

      {/* CHAPTER 05: TOTE BAGS (UTILITY & FORM "CARRY DIFFERENT") */}
      <ToteBagsEditorial />

      {/* CHAPTER 06: THE BAZZARO MOMENT (EMOTIONAL CAMPAIGN POSTER) */}
      <TheMoment />

      {/* CHAPTER 07: CORPORATE / DIWALI GIFTING (GIFT BEYOND ORDINARY) */}
      <CorporateGifting />
    </div>
  );
}
