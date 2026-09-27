import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <span className="text-[11px] uppercase tracking-widest-plus text-red">
        Error 404
      </span>
      <h1 className="font-display text-4xl md:text-6xl mt-4">
        Page not found
      </h1>
      <p className="text-sm text-ink/60 mt-4 max-w-md mx-auto">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block border border-ink rounded-brand text-[11px] uppercase tracking-widest-plus px-8 py-3 hover:bg-ink hover:text-cream transition-colors"
      >
        Back to Home
      </Link>
    </Container>
  );
}
