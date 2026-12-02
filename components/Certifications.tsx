"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import Reveal from "./Reveal";

export type Certificate = {
  title: string;
  issuer: string;
  number: string;
  validity: string;
  verifyUrl: string;
  verifyHint?: string;
  /** Card image (small). */
  src: string;
  /** Zoom-view image (full resolution). */
  fullSrc: string;
  width: number;
  height: number;
  alt: string;
};

export default function Certifications({ items }: { items: Certificate[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  return (
    <>
      <ul
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
        aria-label="Certifications"
      >
        {items.map((c, i) => (
          <Reveal
            as="li"
            key={c.title}
            delay={i * 90}
            className="w-[85%] shrink-0 snap-start md:w-auto"
          >
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sh-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <button
                ref={(el) => {
                  triggerRefs.current[i] = el;
                }}
                type="button"
                onClick={() => setOpen(i)}
                className="relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden border-b border-sh-100 bg-white focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-sh-600"
                aria-label={`View ${c.title} full size`}
              >
                <Image
                  src={c.src}
                  alt={c.alt}
                  width={c.width}
                  height={c.height}
                  loading="lazy"
                  sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 85vw"
                  className="absolute inset-0 h-full w-full object-contain p-4"
                />
                <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-sh-900/80 text-white opacity-90 transition group-hover:opacity-100">
                  <ZoomIn size={16} aria-hidden />
                </span>
              </button>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-semibold text-sh-900">{c.title}</h3>
                <p className="mt-1 text-xs text-gray-500">{c.issuer}</p>
                <dl className="mt-3 space-y-1 text-sm text-gray-700">
                  <div>
                    <dt className="sr-only">Number</dt>
                    <dd className="font-medium break-words">{c.number}</dd>
                  </div>
                  <div>
                    <dt className="sr-only">Validity</dt>
                    <dd className="text-gray-600">{c.validity}</dd>
                  </div>
                </dl>
                <div className="mt-auto pt-4">
                  <a
                    href={c.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-sh-600 hover:text-sh-700 hover:underline"
                    aria-label={`Verify ${c.title} on ${new URL(c.verifyUrl).hostname} (opens in a new tab)`}
                  >
                    Verify <span aria-hidden>↗</span>
                  </a>
                  {c.verifyHint && <span className="ml-2 text-xs text-gray-500">{c.verifyHint}</span>}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>

      {open !== null && (
        <Lightbox
          items={items}
          index={open}
          onIndex={setOpen}
          onClose={() => {
            const last = open;
            setOpen(null);
            triggerRefs.current[last]?.focus();
          }}
        />
      )}
    </>
  );
}

function Lightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: Certificate[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const n = items.length;
  const c = items[index];
  const prev = useCallback(() => onIndex((index - 1 + n) % n), [index, n, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % n), [index, n, onIndex]);

  // Lock body scroll while open.
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Keyboard: Esc closes, arrows navigate, Tab stays inside the dialog.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button, a[href]");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  const navBtn =
    "absolute top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-sh-900 shadow-lg transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${c.title} — certificate ${index + 1} of ${n}`}
      className="fixed inset-0 z-[130] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-sh-900 shadow-lg transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-5 sm:top-5"
      >
        <X size={20} aria-hidden />
      </button>

      {n > 1 && (
        <button type="button" onClick={prev} aria-label="Previous certificate" className={`${navBtn} left-2 sm:left-5`}>
          <ChevronLeft size={22} aria-hidden />
        </button>
      )}

      <figure className="flex max-h-full max-w-5xl flex-col items-center" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <Image
          key={c.fullSrc}
          src={c.fullSrc}
          alt={c.alt}
          width={c.width}
          height={c.height}
          className="h-auto max-h-[calc(100vh-7rem)] w-auto max-w-full rounded-lg bg-white object-contain shadow-2xl"
        />
        <figcaption className="mt-3 text-center text-sm text-white/85">
          {c.title} <span className="text-white/50">· {index + 1} / {n}</span>
        </figcaption>
      </figure>

      {n > 1 && (
        <button type="button" onClick={next} aria-label="Next certificate" className={`${navBtn} right-2 sm:right-5`}>
          <ChevronRight size={22} aria-hidden />
        </button>
      )}
    </div>
  );
}
