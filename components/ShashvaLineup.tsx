import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { SectionTitle } from "./ui";
import { products } from "@/content/products";

const href = "/shashva/products/";

// Packaged hero items (cut-outs). `h` is the pack height in em, so the whole lineup scales with the
// container font-size (see the responsive text-[..] classes below). Centre packs are taller and sit forward.
const packs = [
  { src: "/images/lineup/oil.png", w: 217, ih: 900, alt: "Shashva Virgin Coconut Oil, cold pressed, 500 ml bottle", h: 17, lift: 0 },
  { src: "/images/lineup/desiccated.png", w: 588, ih: 900, alt: "Shashva Desiccated Coconut stand-up pouch", h: 21, lift: 0 },
  { src: "/images/lineup/milk.png", w: 582, ih: 900, alt: "Shashva Coconut Milk retort pouch", h: 21, lift: 0 },
  { src: "/images/lineup/moringa.png", w: 547, ih: 900, alt: "Shashva Moringa Powder pack", h: 17, lift: 0 },
];

const tileSlugs = ["coconut-sugar", "semi-husked-coconuts", "millets", "traditional-pickles", "gooseberry", "fresh-vegetables"];
const tiles = tileSlugs.map((s) => products.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => !!p);

const AtoZ = [...products].sort((a, b) => a.name.localeCompare(b.name));

export default function ShashvaLineup() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F8F5] via-[#EEF5F0] to-[#F8FAF8] py-14 md:py-20">
      {/* studio spotlight behind the lineup */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[34%] h-[520px] w-[920px] max-w-none -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.95),rgba(255,255,255,0.45)_55%,transparent)]"
      />
      <div className="container-x relative">
        <SectionTitle
          theme="sh"
          center
          eyebrow="Our product range"
          title={`${products.length} export products across 4 categories`}
          text="Coconut products, millets, fresh produce, pickles and moringa powder — each with full export specifications."
        />

        {/* Hero packs on the podium */}
        <Reveal className="mx-auto mt-4 max-w-4xl">
          <Link href={href} aria-label="View all Shashva export products" className="block text-[7px] sm:text-[11px] lg:text-[15px]">
            <div className="relative flex items-end justify-center gap-[1.2em] px-2 pt-6 sm:gap-[2.2em]">
              {packs.map((p) => (
                <Image
                  key={p.src}
                  src={p.src}
                  alt={p.alt}
                  width={p.w}
                  height={p.ih}
                  quality={90}
                  sizes="(min-width: 1024px) 220px, 25vw"
                  className="relative z-10 w-auto max-w-none drop-shadow-[0_18px_14px_rgba(15,40,25,0.28)]"
                  style={{ height: `${p.h}em` }}
                />
              ))}
            </div>
            {/* podium / shelf */}
            <div aria-hidden className="relative mx-auto -mt-[1.6em] h-[3.2em] w-[96%]">
              <div className="absolute inset-x-0 top-0 h-full rounded-[50%] bg-gradient-to-b from-white to-[#DCE8DF] shadow-[0_22px_32px_-8px_rgba(22,62,38,0.30)]" />
              <div className="absolute inset-x-[4%] top-[8%] h-[55%] rounded-[50%] bg-white/80 blur-[2px]" />
            </div>
          </Link>
        </Reveal>

        {/* Remaining range */}
        <Reveal delay={120} className="mx-auto mt-10 max-w-4xl">
          <ul className="grid grid-cols-3 gap-3 sm:gap-4 lg:grid-cols-6">
            {tiles.map((p) => (
              <li key={p.slug}>
                <Link href={href} className="block text-center">
                  <span className="relative block aspect-square overflow-hidden rounded-2xl border-2 border-white bg-white shadow-[0_8px_18px_-6px_rgba(22,62,38,0.25)]">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(min-width: 1024px) 140px, 30vw"
                      className="object-cover"
                      style={{ objectPosition: p.images[0].position }}
                    />
                  </span>
                  <span className="mt-2 block text-xs font-semibold leading-tight text-sh-900 sm:text-[13px]">{p.name.replace(/ \(.*\)$/, "")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Product index */}
        <Reveal delay={160} className="mx-auto mt-10 max-w-3xl">
          <ul className="flex flex-wrap justify-center gap-2" aria-label="All Shashva export products">
            {AtoZ.map((p) => (
              <li key={p.slug}>
                <Link
                  href={href}
                  className="inline-block rounded-full border border-emerald-900/15 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-sh-800 sm:text-[13px]"
                >
                  {p.name.replace(/ \(.*\)$/, "")}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-8 flex justify-center">
          <Link
            href={href}
            className="inline-flex items-center gap-2 rounded-full bg-[#1E5631] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition hover:bg-[#163E26]"
          >
            Explore All {products.length} Export Products <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
