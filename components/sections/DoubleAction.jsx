"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { MicrobeIcon, FlameIcon, BatteryIcon, UtensilsIcon } from "../ui/Icons";
import { EASE } from "../ui/motion";

const BENEFITS = [
  {
    icon: MicrobeIcon,
    t: "ভেতর থেকে জীবাণু ও ইনফেকশন দূর করে",
    d: "ট্যাবলেট ও সিরাপের ভেষজ উপাদানগুলো জরায়ু ও মূত্রনালীর অভ্যন্তরীণ প্রদাহ ও সংক্রমণ দূর করে এবং স্রাবের মূল কারণ নির্মূল করে।",
  },
  {
    icon: FlameIcon,
    t: "দ্রুত জ্বালাপোড়া ও চুলকানি প্রশমন করে",
    d: "ব্যবহারের প্রথম কয়েক দিনের মধ্যেই মূত্রনালীর জ্বালাপোড়া, চুলকানি ও অস্বস্তিকর স্রাবের পরিমাণ নিয়ন্ত্রণে নিয়ে আসে।",
  },
  {
    icon: BatteryIcon,
    t: "কোমর ব্যথা ও দুর্বলতা কাটিয়ে শক্তি জোগায়",
    d: "সাদাস্রাবের কারণে শরীরের যে ক্ষয় হয়, প্রাকৃতিক খনিজ ও ভেষজ উপাদান তা পূরণ করে কোমর ব্যথা কমায় এবং শরীরকে ভেতর থেকে শক্তিশালী করে।",
  },
  {
    icon: UtensilsIcon,
    t: "হজমশক্তি ও রুচি বাড়ায়",
    d: "পেটের গ্যাস ও অরুচি দূর করে খাবারের প্রতি স্বাভাবিক রুচি ফিরিয়ে আনে এবং মানসিক অস্থিরতা কমিয়ে প্রশান্তি দেয়।",
  },
];

export default function DoubleAction() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const imgRef = useRef(null);
  const { scrollYProgress: imgProg } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const syrupY = useTransform(imgProg, [0, 1], [60, -60]);
  const tabletY = useTransform(imgProg, [0, 1], [110, -40]);
  const ringRot = useTransform(imgProg, [0, 1], [-40, 80]);

  return (
    <section id="why" className="grain relative overflow-hidden bg-leaf-900 py-20 text-white md:py-28">
      <div aria-hidden className="absolute left-1/4 top-0 size-[520px] -translate-x-1/2 rounded-full bg-leaf-600/30 blur-[120px]" />
      <div aria-hidden className="absolute bottom-0 right-0 size-[420px] rounded-full bg-berry-600/25 blur-[120px]" />

      <div className="container-x relative">
        <SectionHeading
          tone="dark"
          eyebrow="ডাবল অ্যাকশন ফর্মুলা"
          title="কেন সাধারণ ওষুধের বদলে বেছে নেবেন Leukoria Care কম্বো কোর্স?"
          intro="অনেক সময় সাময়িক ওষুধে স্রাব কিছুদিনের জন্য কমলেও ওষুধ বন্ধ করলেই তা আবার ফিরে আসে — কারণ সমস্যার মূল গোড়া থেকে সমাধান হয় না। Leukoria Care তৈরি হয়েছে শতভাগ প্রাকৃতিক ভেষজ মূল, ফল ও খনিজ উপাদানের (পতঙ্গাসব ফর্মুলাসহ) সমন্বয়ে।"
        />

        <div className="mt-14 grid items-start gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-16">
          {/* প্রোডাক্ট কম্পোজিশন — স্ক্রলে ভিন্ন গতিতে চলে (depth) */}
          <div ref={imgRef} className="relative lg:sticky lg:top-28">
            <div className="relative mx-auto aspect-square w-full max-w-[460px]">
              <motion.div style={{ rotate: ringRot }} className="absolute inset-0 rounded-full border border-dashed border-white/15" />
              <div className="absolute inset-[12%] rounded-full bg-gradient-to-b from-white/[0.08] to-transparent ring-1 ring-white/10" />
              <div className="absolute inset-[26%] rounded-full bg-berry-500/30 blur-3xl" />

              {["সিরাপ", "ট্যাবলেট"].map((label, i) => (
                <motion.span
                  key={label}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.4 + i * 0.15 }}
                  className={`absolute z-20 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-leaf-900 shadow-lg md:text-sm ${
                    i === 0 ? "right-[4%] top-[18%]" : "left-[2%] bottom-[26%]"
                  }`}
                >
                  {i === 0 ? "রাতে ১ চা-চামচ" : "সকালে ১টি"} • {label}
                </motion.span>
              ))}

              <motion.div style={{ y: syrupY }} className="absolute bottom-[8%] left-[44%] h-[84%]">
                <Image src="/images/syrup.webp" alt="Leukoria Care সিরাপ" width={367} height={1000} className="h-full w-auto drop-shadow-[0_40px_40px_rgba(0,0,0,0.45)]" />
              </motion.div>
              <motion.div style={{ y: tabletY }} className="absolute bottom-[6%] left-[16%] z-10 h-[48%]">
                <Image src="/images/tablet.webp" alt="Leukoria Care ট্যাবলেট" width={376} height={679} className="h-full w-auto drop-shadow-[0_40px_40px_rgba(0,0,0,0.45)]" />
              </motion.div>
            </div>
          </div>

          {/* বেনিফিট টাইমলাইন — স্ক্রলের সাথে লাইন ভরে ওঠে */}
          <div ref={listRef} className="relative">
            <div className="absolute left-[27px] top-2 bottom-2 w-px bg-white/10 md:left-[31px]" />
            <motion.div style={{ scaleY: line }} className="absolute left-[27px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-leaf-300 via-berry-300 to-berry-500 md:left-[31px]" />
            <ul className="space-y-6 md:space-y-8">
              {BENEFITS.map(({ icon: Icon, t, d }, i) => (
                <motion.li
                  key={t}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="relative flex gap-5 md:gap-6"
                >
                  <motion.span
                    initial={{ scale: 0.4, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                    className="relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-leaf-500 to-leaf-700 text-white shadow-[0_10px_30px_-10px_rgba(47,158,91,0.8)] ring-4 ring-leaf-900 md:size-16"
                  >
                    <Icon className="size-7" />
                  </motion.span>
                  <div className="rounded-3xl bg-white/[0.05] p-5 ring-1 ring-white/10 backdrop-blur transition-colors duration-500 hover:bg-white/[0.09] md:p-6">
                    <span className="text-xs font-semibold tracking-wider text-berry-300">ধাপ {["১", "২", "৩", "৪"][i]}</span>
                    <h3 className="mt-1 font-display text-lg font-bold md:text-xl">{t}</h3>
                    <p className="mt-2 leading-relaxed text-leaf-50/75">{d}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
