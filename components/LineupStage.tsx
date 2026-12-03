"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Consolidated A-to-Z Shashva packaged family.
 * Everything is sized in `em` off one root font-size, so the whole group scales as a unit
 * (no horizontal overflow, no broken overlaps) from phone to desktop.
 * Photographic packs are transparent PNG cut-outs; the rest are drawn packs (CSS) using the
 * real Shashva mark and product photography, so the lineup reads as one brand.
 */

const href = "/shashva/products/";
const shadow = "drop-shadow(0 0.9em 0.7em rgba(15,40,25,0.26)) drop-shadow(0 0.15em 0.2em rgba(15,40,25,0.22))";
const display = { fontFamily: "var(--font-display)" } as const;

/* ---------- shared bits ---------- */

function Badge({ size }: { size: number }) {
  return (
    <span
      className="relative block shrink-0 rounded-full bg-white shadow-[0_0.15em_0.4em_rgba(0,0,0,0.25)]"
      style={{ width: `${size}em`, height: `${size}em` }}
    >
      <Image src="/logos/shashva-logo.png" alt="" fill sizes="64px" className="object-contain p-[12%]" />
    </span>
  );
}

function Photo({ src, pos = "50% 50%", className = "" }: { src: string; pos?: string; className?: string }) {
  return <Image src={src} alt="" fill sizes="240px" className={`object-cover ${className}`} style={{ objectPosition: pos }} />;
}

/** Generic Shashva stand-up pouch, drawn to match the photographed packs. */
function Pouch({
  h, bg, accent, ink, title, tag, photo, pos, note,
}: {
  h: number; bg: string; accent: string; ink: string; title: string[]; tag: string; photo: string; pos?: string; note: string;
}) {
  const w = h * 0.655;
  return (
    <div className="relative" style={{ width: `${w}em`, height: `${h}em`, ["--ink" as string]: ink } as CSSProperties}>
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ background: bg, borderRadius: `${h * 0.03}em ${h * 0.03}em ${h * 0.05}em ${h * 0.05}em` }}
      >
        {/* crimped top seal + zip */}
        <div className="absolute inset-x-0 top-0 h-[3.2%] bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.22)_0_2px,rgba(0,0,0,0.08)_2px_4px)]" />
        <div className="absolute inset-x-0 top-[7%] h-px bg-white/25" />
        {/* top accent band */}
        <div className="absolute inset-x-0 top-0 h-[22%]" style={{ background: accent }} />
        <div className="absolute left-1/2 top-[7%] -translate-x-1/2">
          <Badge size={h * 0.18} />
        </div>
        <div className="absolute inset-x-0 top-[27%] text-center" style={display}>
          <div className="font-medium leading-none" style={{ color: ink, fontSize: `${h * 0.04}em`, opacity: 0.9 }}>Nature&apos;s Finest</div>
          <div className="mt-[0.2em] font-extrabold uppercase leading-[0.95] tracking-tight" style={{ color: ink, fontSize: `${title.length > 1 ? h * 0.078 : h * 0.1}em` }}>
            {title.map((t) => (
              <div key={t}>{t}</div>
            ))}
          </div>
          <div
            className="mx-auto mt-[0.35em] w-fit px-[0.9em] py-[0.18em] font-bold uppercase leading-none"
            style={{ background: accent, color: "#173b24", fontSize: `${h * 0.032}em`, clipPath: "polygon(4% 0,100% 0,96% 100%,0 100%)" }}
          >
            {tag}
          </div>
        </div>
        {/* product window */}
        <div className="absolute bottom-[9%] left-1/2 aspect-square w-[56%] -translate-x-1/2 overflow-hidden rounded-full ring-[0.28em] ring-white/90 shadow-[0_0.3em_0.8em_rgba(0,0,0,0.35)]">
          <Photo src={photo} pos={pos} />
        </div>
        <div className="absolute inset-x-0 bottom-[3%] text-center font-semibold uppercase tracking-wider" style={{ ...display, color: ink, fontSize: `${h * 0.024}em`, opacity: 0.85 }}>
          {note}
        </div>
        {/* sheen */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(255,255,255,0.20)_0%,rgba(255,255,255,0)_22%,rgba(255,255,255,0)_70%,rgba(0,0,0,0.12)_100%)]" />
      </div>
    </div>
  );
}

/** Glass jar with a metal lid and a paper label. */
function Jar({ h }: { h: number }) {
  const w = h * 0.82;
  return (
    <div className="relative" style={{ width: `${w}em`, height: `${h}em` }}>
      {/* lid */}
      <div className="absolute inset-x-[12%] top-0 h-[17%] rounded-t-[0.5em] rounded-b-[0.15em] bg-[linear-gradient(90deg,#0f3a22,#2f7a45_35%,#1a5a33_60%,#0c2f1c)] shadow-[inset_0_-0.15em_0.2em_rgba(0,0,0,0.35)]">
        <div className="absolute inset-x-0 top-[28%] h-[44%] bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.16)_0_1px,transparent_1px_5px)]" />
      </div>
      {/* glass body */}
      <div className="absolute inset-x-0 bottom-0 top-[14%] overflow-hidden rounded-[22%/12%_12%_12%_12%] border border-white/70 bg-[linear-gradient(90deg,rgba(255,255,255,0.7),rgba(240,248,243,0.35)_30%,rgba(235,244,238,0.25)_70%,rgba(255,255,255,0.7))]">
        {/* pickle contents */}
        <div className="absolute inset-x-[5%] bottom-[4%] top-[18%] overflow-hidden rounded-[18%/10%]">
          <Photo src="/images/products/pickles-jar.jpg" pos="50% 62%" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.25),transparent_25%,transparent_75%,rgba(0,0,0,0.25))]" />
        </div>
        {/* label */}
        <div className="absolute inset-x-[10%] top-[30%] bottom-[16%] flex flex-col items-center justify-center rounded-[0.35em] bg-[#FBF6E8] text-center shadow-[0_0.1em_0.3em_rgba(0,0,0,0.3)]" style={display}>
          <Badge size={h * 0.2} />
          <div className="mt-[0.4em] font-extrabold uppercase leading-[1] text-[#7a2a12]" style={{ fontSize: `${h * 0.075}em` }}>Traditional<br />Pickles</div>
          <div className="mt-[0.35em] h-[0.12em] w-[40%] bg-[#C9962C]" />
          <div className="mt-[0.3em] font-semibold uppercase tracking-wider text-[#173b24]" style={{ fontSize: `${h * 0.04}em` }}>Mango &amp; Lemon</div>
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-[8%] w-[9%] rounded-full bg-white/45 blur-[1px]" />
      </div>
    </div>
  );
}

/** Branded mesh export bag with semi-husked coconuts. */
function MeshBag({ h }: { h: number }) {
  const w = h * 0.86;
  return (
    <div className="relative" style={{ width: `${w}em`, height: `${h}em` }}>
      {/* gathered neck + tie */}
      <div className="absolute left-1/2 top-0 h-[16%] w-[34%] -translate-x-1/2 bg-[#C47A2C]" style={{ clipPath: "polygon(10% 0,90% 0,100% 100%,0 100%)" }} />
      <div className="absolute left-1/2 top-[12%] h-[7%] w-[44%] -translate-x-1/2 rounded-full bg-[#1E5631] shadow-[0_0.1em_0.2em_rgba(0,0,0,0.3)]" />
      {/* bag */}
      <div className="absolute inset-x-0 bottom-0 top-[15%] overflow-hidden rounded-[48%_48%_16%_16%/30%_30%_10%_10%]">
        <Photo src="/images/products/semi-husked-coconuts.jpg" pos="50% 55%" />
        {/* mesh weave */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(255,236,200,0.5)_0_1px,transparent_1px_0.55em),repeating-linear-gradient(-45deg,rgba(255,236,200,0.5)_0_1px,transparent_1px_0.55em)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.3),transparent_25%,transparent_72%,rgba(0,0,0,0.3))]" />
        {/* label */}
        <div className="absolute inset-x-[14%] bottom-[11%] top-[46%] flex flex-col items-center justify-center rounded-[0.35em] bg-white/95 text-center shadow-[0_0.1em_0.4em_rgba(0,0,0,0.35)]" style={display}>
          <Badge size={h * 0.2} />
          <div className="mt-[0.35em] font-extrabold uppercase leading-[0.98] text-[#173b24]" style={{ fontSize: `${h * 0.072}em` }}>Semi-Husked<br />Coconuts</div>
          <div className="mt-[0.3em] font-semibold uppercase tracking-wider text-[#8a5a1c]" style={{ fontSize: `${h * 0.036}em` }}>Export Grade</div>
        </div>
      </div>
    </div>
  );
}

/** Export fresh-produce crate (gooseberry + vegetables). */
function Crate({ h }: { h: number }) {
  const w = h * 1.18;
  return (
    <div className="relative" style={{ width: `${w}em`, height: `${h}em` }}>
      {/* produce heap */}
      <div className="absolute inset-x-[6%] top-0 h-[62%] overflow-hidden rounded-t-[50%] rounded-b-[0.3em]">
        <div className="absolute inset-y-0 left-0 w-1/2"><Photo src="/images/products/gooseberry.jpg" pos="50% 50%" /></div>
        <div className="absolute inset-y-0 right-0 w-1/2"><Photo src="/images/products/vegetables-green-chilli.jpg" pos="50% 50%" /></div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),transparent_40%,rgba(0,0,0,0.25))]" />
      </div>
      {/* crate */}
      <div className="absolute inset-x-0 bottom-0 top-[44%] rounded-[0.35em] bg-[repeating-linear-gradient(180deg,#D9B27A_0_30%,#B98B52_30%_34%)] shadow-[inset_0_0.2em_0.3em_rgba(255,255,255,0.3),inset_0_-0.3em_0.4em_rgba(80,45,10,0.4)]">
        <div className="absolute inset-y-0 left-0 w-[7%] bg-[linear-gradient(90deg,#8a6130,#b98b52)]" />
        <div className="absolute inset-y-0 right-0 w-[7%] bg-[linear-gradient(270deg,#8a6130,#b98b52)]" />
        <div className="absolute inset-x-[16%] inset-y-[16%] flex items-center justify-center gap-[0.5em] rounded-[0.3em] bg-[#FBF6E8] px-[0.5em] shadow-[0_0.1em_0.3em_rgba(0,0,0,0.35)]" style={display}>
          <Badge size={h * 0.26} />
          <div className="font-extrabold uppercase leading-[1] text-[#173b24]" style={{ fontSize: `${h * 0.08}em` }}>
            Fresh Produce
            <div className="mt-[0.2em] font-semibold tracking-wider text-[#8a5a1c]" style={{ fontSize: `${h * 0.045}em` }}>Gooseberry &amp; Vegetables</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Photographed({ src, w, ih, h, alt }: { src: string; w: number; ih: number; h: number; alt: string }) {
  return <Image src={src} alt={alt} width={w} height={ih} quality={90} sizes="(min-width: 1024px) 240px, 22vw" className="block w-auto max-w-none" style={{ height: `${h}em` }} />;
}

/* ---------- lineup ---------- */

type Item = { key: string; label: string; node: ReactNode };

const back: Item[] = [
  { key: "millets", label: "Millets", node: (
    <Pouch h={18.5} bg="linear-gradient(180deg,#8a5a1c,#6b4210)" accent="#E8C46A" ink="#FFF6DE" title={["Millets"]} tag="Ancient grains" photo="/images/products/millets.jpg" note="100% natural · Gluten free" />
  ) },
  { key: "desiccated", label: "Desiccated Coconut", node: <Photographed src="/images/lineup/desiccated.png" w={588} ih={900} h={22} alt="Shashva Desiccated Coconut stand-up pouch" /> },
  { key: "milk", label: "Coconut Milk", node: <Photographed src="/images/lineup/milk.png" w={582} ih={900} h={22} alt="Shashva Coconut Milk retort pouch" /> },
  { key: "moringa", label: "Moringa Powder", node: <Photographed src="/images/lineup/moringa.png" w={547} ih={900} h={19.5} alt="Shashva Moringa Powder pack" /> },
  { key: "sugar", label: "Coconut Sugar", node: (
    <Pouch h={18.5} bg="linear-gradient(180deg,#B5651D,#8f4a10)" accent="#F1D9A0" ink="#FFF6E6" title={["Coconut", "Sugar"]} tag="Natural sweetener" photo="/images/products/coconut-sugar.jpg" note="Low GI · Unrefined" />
  ) },
  { key: "oil", label: "Virgin Coconut Oil", node: <Photographed src="/images/lineup/oil.png" w={217} ih={900} h={17.5} alt="Shashva Virgin Coconut Oil, cold pressed, 500 ml bottle" /> },
];

const front: Item[] = [
  { key: "pickles", label: "Traditional Pickles", node: <Jar h={9.2} /> },
  { key: "coconuts", label: "Semi-Husked Coconuts", node: <MeshBag h={9.8} /> },
  { key: "produce", label: "Fresh Produce", node: <Crate h={8.4} /> },
];

function Reveal({ show, delay, instant, children, className = "" }: { show: boolean; delay: number; instant: boolean; children: ReactNode; className?: string }) {
  return (
    <div
      className={className}
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "translate3d(0,0,0) scale(1)" : "translate3d(0,24px,0) scale(0.96)",
        transition: instant ? "none" : `opacity 600ms ease-out ${delay}ms, transform 650ms ease-out ${delay}ms`,
        willChange: show ? "auto" : "opacity, transform",
        transformOrigin: "50% 100%",
      }}
    >
      {children}
    </div>
  );
}

export default function LineupStage() {
  const ref = useRef<HTMLAnchorElement>(null);
  const [show, setShow] = useState(false);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInstant(true);
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // centre packs first, outer packs settle in afterwards; front layer last
  const mid = (back.length - 1) / 2;
  return (
    <Link
      ref={ref}
      href={href}
      aria-label="View all Shashva export products"
      className="relative mx-auto block w-full max-w-[1100px] select-none"
      style={{ fontSize: "min(14px, 1.15vw)" }}
    >
      <div className="relative mx-auto" style={{ width: "76em" }}>
        {/* back row */}
        <div className="relative z-10 flex items-end justify-center gap-[1.3em] pb-[8.4em] pt-[1em]">
          {back.map((it, i) => (
            <Reveal key={it.key} show={show} instant={instant} delay={Math.round(Math.abs(i - mid) * 90)} className="shrink-0">
              <div style={{ filter: shadow }} aria-label={it.label}>{it.node}</div>
            </Reveal>
          ))}
        </div>

        {/* studio shelf */}
        <div aria-hidden className="absolute inset-x-[-3%] bottom-0 z-0 h-[11em]">
          <div className="absolute inset-x-0 bottom-0 top-[14%] rounded-[1.4em] bg-gradient-to-b from-white via-[#F6F9F6] to-[#DDE8E0] shadow-[0_2.2em_3em_-1.2em_rgba(22,62,38,0.28),inset_0_0.15em_0_rgba(255,255,255,1)]" />
          <div className="absolute inset-x-[2%] top-[11%] h-[1.2em] rounded-full bg-white/70 blur-[3px]" />
        </div>

        {/* front layer */}
        <div className="absolute inset-x-0 bottom-[1.1em] z-20 flex items-end justify-center gap-[4.2em]">
          {front.map((it, i) => (
            <Reveal key={it.key} show={show} instant={instant} delay={420 + i * 110}>
              <div style={{ filter: shadow }} aria-label={it.label}>{it.node}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </Link>
  );
}
