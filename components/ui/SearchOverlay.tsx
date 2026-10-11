"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";

interface Result {
  slug: string;
  name: string;
  price: number;
  currency: string;
  categorySlug: string;
  isSale: boolean;
  imageSrc: string | null;
}

export function SearchOverlay({
  trigger,
  className,
}: {
  trigger?: (open: () => void) => React.ReactNode;
  className?: string;
} = {}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [items, setItems] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  // Open on global ⌘K / Ctrl+K
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape" && open) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Focus input + lock scroll on open
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const raf = requestAnimationFrame(() => inputRef.current?.focus());
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      prev?.focus();
    };
  }, [open]);

  // Debounced fetch
  useEffect(() => {
    if (!q.trim()) return;
    const handle = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/search/?q=${encodeURIComponent(q.trim())}`
        );
        const data = (await res.json()) as { ok: boolean; items: Result[] };
        if (data.ok) setItems(data.items);
      } catch {
        setItems([]);
      } finally {
        setLoading(false);
      }
    }, 150);
    return () => clearTimeout(handle);
  }, [q]);

  function close() {
    setOpen(false);
    setQ("");
    setItems([]);
  }

  function submit() {
    if (!q.trim()) return;
    router.push(`/search/?q=${encodeURIComponent(q.trim())}`);
    close();
  }

  return (
    <>
      {trigger ? (
        trigger(() => setOpen(true))
      ) : (
        <button
          type="button"
          aria-label="Search"
          onClick={() => setOpen(true)}
          className={cn("hidden sm:flex items-center justify-center text-ink/70 hover:text-brand-cocoa transition-colors", className)}
        >
          <Search size={19} strokeWidth={1.5} />
        </button>
      )}

      {open && (
        <div
          className="fixed inset-0 z-[80] flex flex-col bg-cream/95 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <div className="border-b border-ink/15">
            <div className="mx-auto max-w-[920px] px-4 md:px-8 py-6 flex items-center gap-4">
              <Search
                size={22}
                strokeWidth={1.5}
                className="text-ink/60 shrink-0"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="search"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  if (!e.target.value.trim()) setItems([]);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") submit();
                }}
                placeholder="Search totes, materials, colors…"
                className="flex-1 bg-transparent text-2xl md:text-3xl font-display focus:outline-none placeholder:text-ink/40"
                aria-controls="search-results"
                aria-autocomplete="list"
              />
              <button
                type="button"
                onClick={close}
                aria-label="Close search"
                className="text-ink/60 hover:text-red transition-colors shrink-0"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="mx-auto max-w-[920px] px-4 md:px-8 py-6">
              {!q.trim() && (
                <p className="text-sm text-ink/60">
                  Try <kbd className="font-mono text-[11px] bg-cream-dark px-1.5 py-0.5 rounded-brand">botanical</kbd>{" "}
                  or{" "}
                  <kbd className="font-mono text-[11px] bg-cream-dark px-1.5 py-0.5 rounded-brand">anime</kbd>
                </p>
              )}

              {q.trim() && loading && items.length === 0 && (
                <p className="text-sm text-ink/60">Searching…</p>
              )}

              {q.trim() && !loading && items.length === 0 && (
                <p className="text-sm text-ink/60">
                  No matches for &ldquo;{q}&rdquo;.
                </p>
              )}

              {items.length > 0 && (
                <>
                  <p className="text-[11px] uppercase tracking-widest-plus text-ink/60 mb-3">
                    Top results
                  </p>
                  <ul
                    id="search-results"
                    className="grid sm:grid-cols-2 gap-3"
                  >
                    {items.map((item) => {
                      const img = item.imageSrc;
                      return (
                        <li key={item.slug}>
                          <Link
                            href={`/product/${item.slug}/`}
                            onClick={close}
                            className="flex items-center gap-4 p-3 rounded-brand hover:bg-cream-dark transition-colors"
                          >
                            <div className="relative w-14 h-16 bg-cream-dark rounded-brand overflow-hidden shrink-0">
                              {img ? (
                                <Image
                                  src={img}
                                  alt={item.name}
                                  fill
                                  sizes="56px"
                                  unoptimized
                                  className="object-cover"
                                />
                              ) : null}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-ink truncate">
                                {item.name}
                              </p>
                              <p
                                className={cn(
                                  "text-[12px]",
                                  item.isSale
                                    ? "text-red"
                                    : "text-ink/60"
                                )}
                              >
                                {formatPrice(item.price, item.currency)}
                              </p>

                            </div>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  <button
                    type="button"
                    onClick={submit}
                    className="mt-6 text-[11px] uppercase tracking-widest-plus text-ink/60 hover:text-red transition-colors"
                  >
                    See all results for &ldquo;{q}&rdquo; →
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
