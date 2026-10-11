import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Sparkles, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-canvas min-h-[70vh] flex items-center justify-center py-20 px-4 text-ink">
      <div className="bg-surface rounded-2xl p-10 sm:p-14 border border-line shadow-card text-center max-w-lg mx-auto">
        <span className="foil-stamp text-xs">ARCHIVE EXCEPTION</span>
        <h1 className="serif-display text-4xl sm:text-5xl mt-3 text-ink">
          The Piece is Unfound
        </h1>
        <p className="font-editorial-serif text-lg sm:text-xl text-ink/75 mt-3 leading-relaxed">
          The chapter or piece you are searching for does not reside in this atelier wing. It may have been archived or repositioned.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="px-8 py-3.5 rounded-full bg-espresso text-ivory text-xs uppercase tracking-widest-plus hover:bg-cocoa transition-all duration-300 font-medium inline-flex items-center gap-2"
          >
            <span>Return to Maison</span>
            <ArrowRight size={13} />
          </Link>
          <Link
            href="/shop/"
            className="px-8 py-3.5 rounded-full border border-line bg-surface text-ink text-xs uppercase tracking-widest-plus hover:border-caramel transition-colors"
          >
            Browse Catalogue
          </Link>
        </div>
      </div>
    </div>
  );
}
