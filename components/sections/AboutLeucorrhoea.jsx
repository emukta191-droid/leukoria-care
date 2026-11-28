"use client";

import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { DropletIcon, AlertIcon } from "../ui/Icons";
import { EASE } from "../ui/motion";

const CAUSES = [
  "হরমোনের স্বাভাবিক পরিবর্তন বা ভারসাম্যহীনতা।",
  "ব্যাকটেরিয়াল ভ্যাজাইনোসিস (Bacterial Vaginosis)।",
  "যোনিপথে ইস্ট বা ফাঙ্গাল সংক্রমণ (Vaginal Candidiasis)।",
  "ট্রাইকোমোনিয়াসিস (Trichomoniasis) এবং সার্ভিসাইটিস (Cervicitis)।",
  "অন্যান্য অভ্যন্তরীণ প্রদাহ বা কিছু যৌনবাহিত সংক্রমণ।",
];

const SIGNS = ["পরিমাণ", "রং", "গন্ধ", "ঘনত্ব"];

export default function AboutLeucorrhoea() {
  return (
    <section id="about" className="relative overflow-hidden bg-gradient-to-b from-berry-50/70 via-[#f6f1fb] to-leaf-50/60 py-20 md:py-28">
      <div aria-hidden className="absolute -left-24 top-10 size-72 rounded-full bg-berry-100/60 blur-3xl" />
      <div aria-hidden className="absolute -right-24 bottom-0 size-80 rounded-full bg-leaf-100/70 blur-3xl" />

      <div className="container-x relative">
        <SectionHeading eyebrow="জেনে নিন" title="সাদাস্রাব কী এবং কখন এটি চিন্তার কারণ হতে পারে?" />

        <div className="mt-12 grid gap-6 md:mt-16 lg:grid-cols-2 lg:gap-8">
          {/* বাম কলাম */}
          <Reveal className="relative rounded-[28px] bg-white/80 p-7 shadow-[0_30px_60px_-40px_rgba(10,51,32,0.45)] ring-1 ring-white backdrop-blur md:p-10">
            <span className="grid size-14 place-items-center rounded-2xl bg-leaf-50 text-leaf-600 ring-1 ring-leaf-100">
              <DropletIcon className="size-7" />
            </span>
            <p className="mt-6 text-[1.05rem] leading-[1.9] text-ink/85 md:text-lg">
              নারীদের যোনিপথ থেকে সাদা বা স্বচ্ছ তরলজাতীয় স্রাব বের হওয়া একটি{" "}
              <span className="font-semibold text-leaf-700">স্বাভাবিক শারীরিক প্রক্রিয়া।</span> এই স্রাব যোনিপথকে আর্দ্র ও পরিষ্কার
              রাখতে এবং সংক্রমণ থেকে সুরক্ষায় ভূমিকা রাখে।
            </p>
            <p className="mt-4 text-[1.05rem] leading-[1.9] text-ink/85 md:text-lg">
              তবে কখনো কখনো স্রাবের পরিবর্তন কোনো{" "}
              <span className="font-semibold text-berry-600">সংক্রমণ বা অন্য সমস্যার লক্ষণ</span> হতে পারে। খেয়াল রাখুন —
            </p>
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.6 }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
              className="mt-6 grid grid-cols-4 gap-2 sm:gap-3"
            >
              {SIGNS.map((s) => (
                <motion.div
                  key={s}
                  variants={{
                    hidden: { opacity: 0, scale: 0.85, y: 10 },
                    show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 20 } },
                  }}
                  className="rounded-2xl bg-gradient-to-b from-berry-50 to-white px-2 py-4 text-center ring-1 ring-berry-100"
                >
                  <span className="block text-xs text-muted">পরিবর্তন</span>
                  <span className="mt-1 block font-display text-lg font-bold text-berry-700">{s}</span>
                </motion.div>
              ))}
            </motion.div>
          </Reveal>

          {/* ডান কলাম */}
          <Reveal delay={0.1} className="relative overflow-hidden rounded-[28px] bg-leaf-900 p-7 text-white md:p-10">
            <div aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full bg-berry-500/30 blur-3xl" />
            <div className="relative flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-2xl bg-white/10 text-gold ring-1 ring-white/15">
                <AlertIcon className="size-6" />
              </span>
              <h3 className="font-display text-xl font-bold md:text-2xl">অস্বাভাবিক স্রাবের সম্ভাব্য প্রধান কারণসমূহ</h3>
            </div>
            <ol className="relative mt-8 space-y-3">
              {CAUSES.map((c, i) => (
                <motion.li
                  key={c}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
                  className="group flex items-start gap-4 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10 transition-colors hover:bg-white/[0.1]"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-berry-500 font-display text-sm font-bold transition-transform duration-500 group-hover:rotate-[360deg]">
                    {["১", "২", "৩", "৪", "৫"][i]}
                  </span>
                  <span className="pt-1 leading-relaxed text-leaf-50/90">{c}</span>
                </motion.li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
