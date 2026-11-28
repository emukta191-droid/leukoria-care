"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { CheckIcon, LeafIcon } from "../ui/Icons";
import { EASE } from "../ui/motion";

const PRODUCTS = [
  {
    no: "১",
    name: "Leukoria Care Ayurvedic Syrup",
    type: "আয়ুর্বেদিক সিরাপ",
    img: { src: "/images/syrup.webp", w: 367, h: 1000, cls: "h-[88%]" },
    accent: "berry",
    rows: [
      ["পরিমাণ", "২০০ মি.লি. (200 ml)"],
      ["উপাদান", "শতভাগ প্রাকৃতিক ভেষজ মূল, ফল ও খনিজ উপাদান (পতঙ্গাসব ফর্মুলাসমৃদ্ধ)।"],
      ["বৈশিষ্ট্য", "কোনো ক্ষতিকর কেমিক্যাল বা স্টেরয়েড নেই, সম্পূর্ণ পার্শ্বপ্রতিক্রিয়ামুক্ত।"],
    ],
  },
  {
    no: "২",
    name: "Leukoria Care Ayurvedic Tablet",
    type: "আয়ুর্বেদিক ট্যাবলেট",
    img: { src: "/images/tablet.webp", w: 376, h: 679, cls: "h-[66%]" },
    accent: "leaf",
    rows: [
      ["পরিমাণ", "৩০টি ট্যাবলেট (30 Tablets)"],
      ["উপাদান", "বিশুদ্ধ আয়ুর্বেদিক ভেষজ নির্যাস ও প্রাকৃতিক খনিজ।"],
      ["অনুমোদিত ব্যবহার", "দীর্ঘমেয়াদী সাদাস্রাব, তলপেট ব্যথা ও শারীরিক দুর্বলতা নিরাময়ে কার্যকর।"],
    ],
  },
];

const REAL = [
  { src: "/images/real-combo.webp", alt: "Leukoria Care সিরাপ ও ট্যাবলেট — আসল ছবি" },
  { src: "/images/real-syrup.webp", alt: "Leukoria Care সিরাপ — আসল ছবি" },
  { src: "/images/real-tablet.webp", alt: "Leukoria Care ট্যাবলেট — আসল ছবি" },
];

export default function Products() {
  return (
    <section id="products" className="relative bg-cream py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="প্রোডাক্ট পরিচিতি"
          title="দুটি পণ্যের বিস্তারিত পরিচিতি"
          intro="একসাথে কাজ করে বলেই কম্বো কোর্সে মেলে পূর্ণাঙ্গ ফলাফল — সিরাপ ভেতর থেকে পরিষ্কার করে, ট্যাবলেট শক্তি ফেরায়।"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.name} p={p} i={i} />
          ))}
        </div>

        {/* আসল ছবির গ্যালারি — বিশ্বাস তৈরি করে */}
        <Reveal className="mt-16">
          <div className="flex items-end justify-between gap-4">
            <h3 className="font-display text-xl font-bold text-leaf-900 md:text-2xl">আসল প্রোডাক্টের ছবি</h3>
            <span className="text-sm text-muted">যা অর্ডার করবেন, ঠিক তাই পাবেন</span>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3 md:gap-5">
            {REAL.map((r, i) => (
              <motion.figure
                key={r.src}
                initial={{ opacity: 0, y: 30, clipPath: "inset(20% 0 0 0 round 24px)" }}
                whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0 round 24px)" }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1, ease: EASE, delay: i * 0.1 }}
                className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand"
              >
                <Image
                  src={r.src}
                  alt={r.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110"
                />
              </motion.figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProductCard({ p, i }) {
  const berry = p.accent === "berry";
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 }}
      className="group overflow-hidden rounded-[32px] bg-white shadow-[0_30px_60px_-40px_rgba(10,51,32,0.45)] ring-1 ring-leaf-100"
    >
      {/* স্টেজ — হোভার করলে প্রোডাক্ট "জীবন্ত" হয়ে ওঠে */}
      <div
        className={`relative flex h-[320px] items-end justify-center overflow-hidden md:h-[380px] ${
          berry ? "bg-gradient-to-b from-berry-50 to-berry-100/60" : "bg-gradient-to-b from-leaf-50 to-leaf-100/70"
        }`}
      >
        <span className="absolute left-6 top-6 font-display text-7xl font-extrabold text-white md:text-8xl">{p.no}</span>
        <span className="absolute right-5 top-5 rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-leaf-800 ring-1 ring-white backdrop-blur">
          {p.type}
        </span>
        <span
          aria-hidden
          className={`absolute bottom-10 left-1/2 size-56 -translate-x-1/2 rounded-full blur-2xl transition-all duration-700 group-hover:scale-125 ${
            berry ? "bg-berry-300/50 group-hover:bg-berry-300/80" : "bg-leaf-300/50 group-hover:bg-leaf-300/80"
          }`}
        />
        {/* হোভারে পাতা ফুটে ওঠে */}
        {[
          "left-[22%] bottom-[30%] -rotate-45",
          "right-[22%] bottom-[44%] rotate-12",
          "left-[30%] top-[22%] rotate-[70deg]",
        ].map((pos, k) => (
          <LeafIcon
            key={k}
            className={`absolute size-7 scale-0 text-leaf-500 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 ${pos}`}
            style={{ transitionDelay: `${k * 90}ms` }}
          />
        ))}
        <div
          className={`relative mb-6 ${p.img.cls} transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-3 group-hover:-rotate-2 group-hover:scale-[1.04]`}
        >
          <Image src={p.img.src} alt={p.name} width={p.img.w} height={p.img.h} className="h-full w-auto drop-shadow-[0_25px_25px_rgba(10,51,32,0.25)]" />
        </div>
      </div>

      <div className="p-6 md:p-8">
        <h3 className="font-display text-xl font-bold text-leaf-900 md:text-2xl">{p.name}</h3>
        <dl className="mt-5 space-y-3">
          {p.rows.map(([k, v]) => (
            <div key={k} className="flex gap-3 rounded-2xl bg-cream p-4">
              <span
                className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-white ${berry ? "bg-berry-600" : "bg-leaf-600"}`}
              >
                <CheckIcon className="size-3.5" strokeWidth={3} />
              </span>
              <div>
                <dt className="text-sm font-bold text-leaf-800">{k}</dt>
                <dd className="mt-0.5 leading-relaxed text-muted">{v}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </motion.article>
  );
}
