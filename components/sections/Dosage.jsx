"use client";

import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { SunIcon, MoonIcon, NoIcon, AlertIcon } from "../ui/Icons";
import { EASE } from "../ui/motion";

const SCHEDULE = [
  {
    icon: SunIcon,
    when: "সকাল",
    what: "ট্যাবলেট",
    dose: "১টি ট্যাবলেট",
    note: "প্রতিদিন সকালে ভরা পেটে (খাবারের পর) সেবন করুন।",
    tone: "from-gold/25 to-white text-[#a8770f]",
  },
  {
    icon: MoonIcon,
    when: "রাত",
    what: "সিরাপ",
    dose: "১ চা-চামচ",
    note: "প্রতিদিন রাতে ভরা পেটে (খাবারের পর) সেবন করুন। ব্যবহারের আগে বোতল ভালোভাবে ঝাঁকিয়ে নিন।",
    tone: "from-berry-100 to-white text-berry-700",
  },
];

const AVOID = ["ঠান্ডা পানি", "অতিরিক্ত ঝাল", "অতিরিক্ত মিষ্টি", "তেলযুক্ত খাবার"];

export default function Dosage() {
  return (
    <section id="dosage" className="relative overflow-hidden bg-sand/60 py-20 md:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="সেবনবিধি" title="সঠিক সেবনবিধি ও প্রয়োজনীয় সতর্কতা" />

        <div className="relative mt-14 grid gap-5 md:grid-cols-2">
          {/* দুই কার্ডকে জোড়া লাগানো রেখা */}
          <div aria-hidden className="absolute left-1/2 top-1/2 hidden h-px w-16 -translate-x-1/2 bg-leaf-700/20 md:block" />
          {SCHEDULE.map(({ icon: Icon, when, what, dose, note, tone }, i) => (
            <motion.div
              key={when}
              initial={{ opacity: 0, y: 40, rotate: i ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 }}
              className="relative overflow-hidden rounded-[28px] bg-white p-7 ring-1 ring-leaf-100 md:p-9"
            >
              <div className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${tone.split(" ").slice(0, 2).join(" ")}`} />
              <div className="relative flex items-center justify-between">
                <span className={`grid size-14 place-items-center rounded-2xl bg-white shadow-sm ${tone.split(" ")[2]}`}>
                  <motion.span
                    animate={i === 0 ? { rotate: 360 } : { rotate: [0, -12, 0] }}
                    transition={i === 0 ? { duration: 18, repeat: Infinity, ease: "linear" } : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="inline-flex"
                  >
                    <Icon className="size-7" />
                  </motion.span>
                </span>
                <span className="font-display text-sm font-bold tracking-wide text-leaf-800/60">প্রতিদিন • {when}</span>
              </div>
              <p className="relative mt-6 text-muted">{what}</p>
              <p className="relative font-display text-3xl font-extrabold text-leaf-900 md:text-4xl">{dose}</p>
              <p className="relative mt-3 leading-relaxed text-ink/80">{note}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="rounded-[28px] bg-white p-7 ring-1 ring-leaf-100 md:p-9">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-leaf-900">
              <NoIcon className="size-6 text-berry-600" /> পথ্য ও পরহেজ
            </h3>
            <p className="mt-2 text-muted">কোর্স চলাকালীন নিচের খাবারগুলো থেকে বিরত থাকতে হবে:</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {AVOID.map((a, i) => (
                <motion.span
                  key={a}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 + i * 0.07 }}
                  className="rounded-full bg-berry-50 px-4 py-2 font-semibold text-berry-700 ring-1 ring-berry-100 line-through decoration-berry-300 decoration-2"
                >
                  {a}
                </motion.span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#fff7e6] to-white p-7 ring-1 ring-gold/40 md:p-9">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-[#8a5a00]">
              <AlertIcon className="size-6" /> বিশেষ সতর্কতা
            </h3>
            <ul className="mt-4 space-y-3 leading-relaxed text-ink/85">
              <li className="flex gap-3">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#c58a12]" />
                মাসিক চলা অবস্থায় ঔষধ খাওয়া বন্ধ রাখতে হবে।
              </li>
              <li className="flex gap-3">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#c58a12]" />
                পূর্ণাঙ্গ ও স্থায়ী ফলাফলের জন্য সিরাপ ও ট্যাবলেট একসাথে নিয়মিত কোর্স সম্পন্ন করুন।
              </li>
              <li className="flex gap-3">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#c58a12]" />
                জটিল লক্ষণ দেখা দিলে স্ত্রীরোগ বিশেষজ্ঞের পরামর্শ নিন।
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
