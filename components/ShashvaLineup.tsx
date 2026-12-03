import LineupStage from "./LineupStage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { SectionTitle } from "./ui";
import { products } from "@/content/products";

const href = "/shashva/products/";

const AtoZ = [...products].sort((a, b) => a.name.localeCompare(b.name));

export default function ShashvaLineup() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F2F7F3] via-[#EAF2EC] to-[#F7F9F7] py-14 md:py-20">
      {/* studio spotlight behind the lineup */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[46%] h-[640px] w-[1100px] max-w-none -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.95),rgba(255,255,255,0.45)_55%,transparent)]"
      />
      <div className="container-x relative">
        <Reveal>
          <SectionTitle
            theme="sh"
            center
            eyebrow="Our product range"
            title={`${products.length} export products across 4 categories`}
            text="Coconut products, millets, fresh produce, pickles and moringa powder — each with full export specifications."
          />
        </Reveal>

        {/* Consolidated A-to-Z packaged family */}
        <div className="mt-6 md:mt-10">
          <LineupStage />
        </div>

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
