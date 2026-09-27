import Link from "next/link";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

export function EditorialBanner({
  eyebrow,
  title,
  description,
  href,
  cta,
  reverse = false,
  image,
}: {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  reverse?: boolean;
  image?: string;
}) {
  return (
    <div
      className={`grid md:grid-cols-2 gap-6 md:gap-10 items-center ${
        reverse ? "md:[direction:rtl]" : ""
      }`}
    >
      <div className={`group block ${reverse ? "md:[direction:ltr]" : ""}`}>
        <PlaceholderImage
          label={title}
          tone="cream"
          aspect="landscape"
          src={image}
          className="transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
      </div>
      <div className={`${reverse ? "md:[direction:ltr]" : ""} max-w-md`}>
        <span className="text-[11px] uppercase tracking-widest-plus text-red">
          {eyebrow}
        </span>
        <h2 className="font-display text-4xl md:text-5xl mt-3 leading-[1.05]">{title}</h2>
        <p className="text-sm text-ink/60 mt-4">{description}</p>
        <Link
          href={href}
          className="link-underline mt-6 inline-block text-[11px] uppercase tracking-widest-plus hover:text-red transition-colors"
        >
          {cta}
        </Link>
      </div>
    </div>
  );
}
