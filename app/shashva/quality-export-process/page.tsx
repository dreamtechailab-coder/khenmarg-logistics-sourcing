import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import RibbonHero from "@/components/RibbonHero";
import { SectionTitle, CtaBand, Check } from "@/components/ui";
import Certifications, { type Certificate } from "@/components/Certifications";

export const metadata: Metadata = {
  title: "Quality & Export Process — Shashva",
  description:
    "How Shashva sources, inspects, packs, documents and ships Indian food products for export — with complete documentation and government certifications.",
};

const steps = [
  { t: "Enquiry & Requirement", d: "We understand your products, specifications, quantities and destination market.", icon: "MessageSquareText" },
  { t: "Sourcing", d: "Products are sourced from trusted farms and processors across India.", icon: "Sprout" },
  { t: "Quality Inspection", d: "Each lot is checked against the agreed specifications before packing.", icon: "SearchCheck" },
  { t: "Processing & Export Packing", d: "Packed to export standards to protect quality in transit.", icon: "PackageCheck" },
  { t: "Documentation & Certification", d: "All export documents and government certifications are prepared.", icon: "FileCheck2" },
  { t: "Customs Clearance", d: "Handled in-house by Khenmarg's customs team.", icon: "Stamp" },
  { t: "Shipment", d: "Sea or air freight, booked and tracked by our logistics arm.", icon: "Ship" },
  { t: "Delivery & Support", d: "On-time arrival at destination and after-sales support.", icon: "Handshake" },
];

const docs = [
  "Commercial Invoice",
  "Packing List",
  "Certificate of Origin",
  "Phytosanitary / Health Certificates (as applicable)",
  "Bill of Lading / Air Waybill",
  "Other buyer-country requirements",
];

// Certificate scans live in public/images/certificates/. `src` is the card image, `fullSrc` the zoom view.
const CERT_DIR = "/images/certificates";
const certifications: Certificate[] = [
  {
    title: "FSSAI Central License",
    issuer: "Food Safety and Standards Authority of India",
    number: "License No: 12426999000490",
    validity: "Valid: fee paid up to 09-09-2027",
    verifyUrl: "https://foscos.fssai.gov.in",
    src: `${CERT_DIR}/FSSAI_Central_License%20(1).jpg`,
    fullSrc: `${CERT_DIR}/FSSAI_Central_License%20(1).jpg`,
    width: 2160,
    height: 3200,
    alt: "FSSAI Central License of Khenmarg Logistics Sourcing Pvt Ltd",
  },
  {
    title: "APEDA Registration (RCMC)",
    issuer: "Agricultural & Processed Food Products Export Development Authority",
    number: "Reg. No: RCMC/APEDA/33236/2026-2027 · Merchant Exporter",
    validity: "Valid up to: 16/08/2031",
    verifyUrl: "https://apeda.gov.in",
    src: `${CERT_DIR}/APEDA_RCMC_Certificate%20(1).jpg`,
    fullSrc: `${CERT_DIR}/APEDA_RCMC_Certificate%20(1).jpg`,
    width: 3040,
    height: 2228,
    alt: "APEDA Registration-cum-Membership Certificate (RCMC) of Khenmarg Logistics Sourcing Pvt Ltd",
  },
  {
    title: "Importer-Exporter Code (IEC)",
    issuer: "Directorate General of Foreign Trade, Govt. of India",
    number: "IEC: AALCK4005B",
    validity: "Issued: 24/05/2025",
    verifyUrl: "https://www.dgft.gov.in",
    verifyHint: "(Services → View Any IEC)",
    src: `${CERT_DIR}/DGFT_IEC_Certificate%20(1).jpg`,
    fullSrc: `${CERT_DIR}/DGFT_IEC_Certificate%20(1).jpg`,
    width: 2258,
    height: 3200,
    alt: "DGFT Importer-Exporter Code (IEC) certificate of Khenmarg Logistics Sourcing Pvt Ltd",
  },
];

export default function Quality() {
  return (
    <>
      <RibbonHero
        theme="sh"
        fullWidth
        fade="linear-gradient(90deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.74) 34%, rgba(255,255,255,0.32) 52%, rgba(255,255,255,0) 66%)"
        eyebrow="Shashva · Quality & export process"
        title="Quality you can trust, from source to shipment"
        intro="Complete documentation, government certifications and on-time shipment — every order."
        slices={[
          { src: "/images/shashva-farm/palms.jpg", alt: "Sunlit coconut palms in a South Indian village", pos: "50% 45%" },
          { src: "/images/shashva-farm/paddy.jpg", alt: "Green paddy fields with a thatched hut and palms", pos: "50% 60%" },
          { src: "/images/shashva-farm/planting.jpg", alt: "Farmers planting rice in a flooded paddy field", pos: "40% 40%" },
          { src: "/images/shashva-farm-grove.jpg", alt: "Sunlit Indian coconut grove", pos: "50% 55%" },
          { src: "/images/products/semi-husked-coconuts.jpg", alt: "Fresh semi-husked coconuts" },
          { src: "/images/products/millets.jpg", alt: "Organic unpolished millets" },
          { src: "/images/products/gooseberry.jpg", alt: "Fresh gooseberries (amla)" },
          { src: "/images/products/pickles-jar.jpg", alt: "Traditional South Indian pickle" },
        ]}
      />
      <section className="container-x py-14 sm:py-20 lg:py-24">
        <SectionTitle theme="sh" center eyebrow="Our export process" title="Eight steps from farm to your port" />
        <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.t} delay={(i % 4) * 90} className="relative rounded-2xl border border-sh-100 bg-white p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-sh-600 text-white">
                  <Icon name={s.icon} size={22} />
                </span>
                <span className="font-display text-3xl font-bold text-sh-100">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="font-semibold text-sh-900">{s.t}</h3>
              <p className="mt-2 text-sm text-gray-600">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section aria-labelledby="certifications-title" className="border-t border-sh-100 py-14 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="mx-auto mb-10 max-w-3xl text-center md:mb-12">
            <div className="eyebrow mb-3 text-sh-600">Certifications</div>
            <h2 id="certifications-title" className="text-3xl font-bold leading-tight text-ink md:text-4xl">
              Registered, licensed and export-ready
            </h2>
            <ul className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-sh-700">
              {["FSSAI Licensed", "APEDA Registered", "DGFT IEC Holder"].map((b) => (
                <li key={b} className="rounded-full border border-sh-100 bg-sh-50 px-3 py-1">{b}</li>
              ))}
            </ul>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              Shashva is a government-registered merchant exporter. Every shipment is backed by these certifications.
            </p>
          </Reveal>
          <Certifications items={certifications} />
        </div>
      </section>

      <section className="bg-sh-50 py-14 sm:py-20 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="eyebrow mb-3 text-sh-600">Documentation</div>
            <h2 className="text-3xl font-bold text-sh-900">Paperwork handled end to end</h2>
            <p className="mt-4 text-lg text-gray-600">
              With Khenmarg&apos;s logistics and customs expertise behind every Shashva order, documentation is complete
              and correct — so your shipment clears without delays.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {docs.map((d) => (
                <li key={d} className="flex gap-3 text-gray-700"><Check theme="sh" /> {d}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="rounded-3xl bg-sh-900 p-10 text-white">
            <div className="eyebrow mb-3 text-sh-100">Quality commitment</div>
            <h2 className="text-3xl font-bold">Consistent quality. Every shipment.</h2>
            <ul className="mt-6 space-y-4 text-white/85">
              {["Products sourced from trusted suppliers", "Inspection before packing", "Hygienic, export-grade packing", "Government certifications for every consignment", "On-time shipment, every time"].map((t) => (
                <li key={t} className="flex gap-3"><Check theme="sh" /> {t}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand theme="sh" title="Start your import order" text="Tell us what you need and where it's going." href="/contact/?type=shashva#enquiry" />
    </>
  );
}
