"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, MapPin, MessageCircle, X, ZoomIn } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import ProductMedia from "@/components/ProductMedia";
import ProductDetailBody, { originOf, whatsappLink } from "@/components/ProductDetail";
import { categoryCounts, productCategories, shashvaProducts, type Product, type ProductFilter } from "@/content/shashvaProducts";

const CLOSE_MS = 200;

export default function ProductGrid() {
  const [cat, setCat] = useState<ProductFilter>("All");
  const [active, setActive] = useState<Product | null>(null);
  const [shown, setShown] = useState(false); // drives the fade/scale transition
  const lastFocus = useRef<HTMLElement | null>(null);
  const list = cat === "All" ? shashvaProducts : shashvaProducts.filter((p) => p.category === cat);

  const open = (p: Product) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setActive(p);
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
  };
  const close = useCallback(() => {
    setShown(false);
    window.setTimeout(() => {
      setActive(null);
      lastFocus.current?.focus?.();
    }, CLOSE_MS);
  }, []);

  return (
    <section className="container-x py-10 md:py-14">
      <div className="mb-10 flex flex-wrap gap-2.5" role="tablist" aria-label="Product categories">
        {productCategories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={`cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition ${
              cat === c ? "bg-sh-600 text-white shadow-md shadow-sh-600/25" : "bg-sh-50 text-sh-700 hover:bg-sh-100"
            }`}
          >
            {c} <span className={`ml-1 text-xs ${cat === c ? "text-white/75" : "text-sh-700/60"}`}>{categoryCounts[c]}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, idx) => (
          <ScrollReveal key={p.slug} delay={(idx % 3) * 75} className="h-full">
          <article
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            aria-label={`${p.name} — view specifications`}
            onClick={() => open(p)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                open(p);
              }
            }}
            className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-sh-100 bg-white transition duration-300 hover:-translate-y-1 hover:border-sh-500/40 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sh-600"
          >
            <div className="relative">
              <ProductMedia product={p} frame="aspect-[16/10]" />
              <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sh-700 shadow-sm">
                {p.category}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h2 className="text-xl font-bold leading-snug text-sh-900">{p.name}</h2>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-600">{p.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {p.highlights.map((h) => (
                  <li key={h} className="rounded-md bg-sh-50 px-2.5 py-1 text-xs font-medium text-sh-700">
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-5">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-sh-600 group-hover:text-sh-700">
                  View Specifications
                  <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </article>
          </ScrollReveal>
        ))}
      </div>

      {active && <ProductModal key={active.slug} p={active} shown={shown} onClose={close} />}
    </section>
  );
}

function ProductModal({ p, shown, onClose }: { p: Product; shown: boolean; onClose: () => void }) {
  const [img, setImg] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const origin = originOf(p);
  const tabbed = p.images.length > 1 && p.images.every((im) => im.label);
  // Full, uncropped gallery (padded main image, thumbnail strip, click-to-zoom lightbox).
  const gallery = p.images.every((im) => im.fit);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const items = panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-end justify-center p-0 transition-opacity duration-200 motion-reduce:transition-none sm:items-center sm:p-6 ${
        shown ? "opacity-100" : "opacity-0"
      }`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-sh-900/60 backdrop-blur-sm" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sh-modal-title"
        className={`relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-y-auto rounded-t-3xl bg-white shadow-2xl transition duration-200 ease-out motion-reduce:transition-none sm:max-h-[90vh] sm:rounded-3xl lg:flex-row lg:overflow-hidden ${
          shown ? "translate-y-0 scale-100 opacity-100" : "translate-y-3 scale-95 opacity-0"
        }`}
      >
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/95 text-sh-900 shadow-md transition hover:bg-sh-50 hover:text-sh-600"
        >
          <X size={20} />
        </button>

        {/* Left: image + export badges */}
        <div className="shrink-0 bg-sh-50 lg:flex lg:w-[42%] lg:flex-col lg:overflow-y-auto">
          {gallery ? (
            <button
              type="button"
              onClick={() => setZoom(true)}
              aria-label="Click to enlarge image"
              className="group relative block aspect-[4/5] w-full shrink-0 cursor-zoom-in overflow-hidden bg-[#f7f5ef] lg:aspect-auto lg:min-h-[320px] lg:flex-1"
            >
              <div className={`absolute ${p.images[img].fit === "cover" ? "inset-0" : "inset-4"}`}>
                <Image
                  key={p.images[img].src}
                  src={p.images[img].src}
                  alt={p.images[img].alt}
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  quality={100}
                  className={`animate-[fadeIn_.3s_ease] motion-reduce:animate-none ${
                    p.images[img].fit === "cover" ? "object-cover object-center contrast-[1.04] saturate-[1.06]" : "object-contain"
                  }`}
                  priority
                />
              </div>
              <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-sh-900/75 px-3 py-1.5 text-[11px] font-semibold text-white opacity-90 transition group-hover:opacity-100">
                <ZoomIn size={14} /> Click to zoom
              </span>
            </button>
          ) : (
          <div
            {...(tabbed
              ? {
                  role: "button",
                  tabIndex: 0,
                  "aria-label": "Click to enlarge image",
                  onClick: () => setZoom(true),
                  onKeyDown: (e: React.KeyboardEvent) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setZoom(true);
                    }
                  },
                }
              : {})}
            className={`group relative w-full overflow-hidden bg-sh-100 lg:aspect-auto lg:min-h-[320px] lg:flex-1 ${
              tabbed ? "aspect-square cursor-zoom-in" : "aspect-[16/10]"
            }`}
          >
            {p.images.map((im, i) => (
              <Image
                key={im.src}
                src={im.src}
                alt={im.alt}
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                quality={im.polish || im.fit === "contain" ? 100 : 90}
                style={im.position ? { objectPosition: im.position } : undefined}
                className={`transition-opacity duration-300 motion-reduce:transition-none ${
                  im.fit === "contain" ? "bg-white object-contain object-center p-3" : "object-cover object-center"
                } ${im.polish ? "contrast-[1.03] saturate-[1.04]" : ""} ${i === img ? "opacity-100" : "opacity-0"}`}
                priority={i === 0}
                aria-hidden={i !== img}
              />
            ))}
            {tabbed && (
              <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-sh-900/75 px-3 py-1.5 text-[11px] font-semibold text-white opacity-90 transition group-hover:opacity-100">
                <ZoomIn size={14} /> Click to zoom
              </span>
            )}
          </div>
          )}
          <div className="space-y-4 p-5">
            {tabbed && (
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product photos">
                {p.images.map((im, i) => (
                  <button
                    key={im.src}
                    type="button"
                    role="tab"
                    aria-selected={i === img}
                    onClick={() => setImg(i)}
                    className={`cursor-pointer rounded-full border-2 px-4 py-1.5 text-xs font-semibold transition ${
                      i === img ? "border-sh-600 bg-white text-sh-700" : "border-transparent bg-sh-100 text-sh-700/70 hover:text-sh-700"
                    }`}
                  >
                    {im.label}
                  </button>
                ))}
              </div>
            )}
            {gallery && p.images.length > 1 && (
              <div className="flex justify-center gap-3" role="group" aria-label="Product photos">
                {p.images.map((im, i) => (
                  <button
                    key={im.src}
                    type="button"
                    onClick={() => setImg(i)}
                    aria-label={`Show photo ${i + 1}: ${im.alt}`}
                    aria-current={i === img}
                    className={`relative h-16 w-16 cursor-pointer overflow-hidden rounded-lg bg-[#f7f5ef] transition sm:h-[72px] sm:w-[72px] ${
                      i === img ? "ring-2 ring-emerald-700" : "opacity-75 ring-1 ring-sh-100 hover:opacity-100"
                    }`}
                  >
                    <Image src={im.src} alt="" fill sizes="72px" className={im.fit === "cover" ? "object-cover object-center contrast-[1.04] saturate-[1.06]" : "object-contain p-1"} />
                  </button>
                ))}
              </div>
            )}
            {!gallery && !tabbed && p.images.length > 1 && (
              <div className="flex gap-2" aria-label="Product photos">
                {p.images.map((im, i) => (
                  <button
                    key={im.src}
                    type="button"
                    onClick={() => setImg(i)}
                    aria-label={`Show photo ${i + 1}`}
                    aria-current={i === img}
                    className={`relative h-14 w-14 cursor-pointer overflow-hidden rounded-lg border-2 transition ${
                      i === img ? "border-sh-600" : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image src={im.src} alt="" fill sizes="56px" className="object-cover" style={im.position ? { objectPosition: im.position } : undefined} />
                  </button>
                ))}
              </div>
            )}
            <ul className="flex flex-wrap gap-2">
              {p.highlights.map((h) => (
                <li key={h} className="rounded-full bg-sh-600 px-3 py-1 text-xs font-semibold text-white">
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: scrollable details */}
        <div className="flex min-w-0 flex-1 flex-col lg:overflow-y-auto">
          <div className="p-5 pt-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="rounded-full bg-sh-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sh-700">{p.category}</span>
              {origin && (
                <span className="inline-flex items-center gap-1 rounded-full border border-sh-100 px-3 py-1 text-[11px] font-semibold text-gray-600">
                  <MapPin size={12} /> Origin: {origin}
                </span>
              )}
            </div>
            <h2 id="sh-modal-title" className="mt-3 text-2xl font-bold leading-tight text-sh-900 sm:text-3xl">
              {p.name}
            </h2>
            <div className="mt-7">
              <ProductDetailBody p={p} />
            </div>
          </div>
          <div className="sticky bottom-0 mt-auto border-t border-sh-100 bg-white/95 p-4 backdrop-blur sm:px-8">
            <a
              href={whatsappLink(p)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sh w-full justify-center !bg-[#1f5c3a] hover:!bg-[#17472d]"
            >
              <MessageCircle size={18} /> Inquire About {p.name} on WhatsApp
            </a>
          </div>
        </div>
      </div>
      {zoom &&
        createPortal(
          <Lightbox image={p.images[img]} onClose={() => setZoom(false)} />,
          document.body
        )}
    </div>
  );
}

function Lightbox({ image, onClose }: { image: Product["images"][number]; onClose: () => void }) {
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    btn.current?.focus();
    // Capture on window so Esc closes only the lightbox, not the product modal behind it.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === "Tab") {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4 sm:p-8"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        ref={btn}
        type="button"
        onClick={onClose}
        aria-label="Close enlarged image"
        className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-sh-900 shadow-lg hover:bg-sh-50"
      >
        <X size={22} />
      </button>
      <div className="relative h-full w-full max-w-5xl" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
        <Image src={image.src} alt={image.alt} fill sizes="100vw" quality={95} className="object-contain" priority />
      </div>
    </div>
  );
}
