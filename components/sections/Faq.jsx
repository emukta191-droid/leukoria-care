"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { PlusIcon } from "../ui/Icons";
import { WhatsAppButton } from "../ui/Buttons";
import { EASE } from "../ui/motion";

const FAQS = [
  {
    q: "সাদা স্রাবের কারণ কী?",
    a: "হরমোনের স্বাভাবিক পরিবর্তন, ব্যাকটেরিয়াল ভ্যাজাইনোসিস, ফাঙ্গাল সংক্রমণ এবং কিছু যৌনবাহিত সংক্রমণের কারণে স্রাবের পরিবর্তন হতে পারে।",
  },
  {
    q: "এতে কি কোনো পার্শ্বপ্রতিক্রিয়া আছে?",
    a: "না, এটি ভেষজ ও প্রাকৃতিক উপাদানে তৈরি এবং কোনো ক্ষতিকর কেমিক্যাল বা স্টেরয়েড না থাকায় কোনো পার্শ্বপ্রতিক্রিয়া নেই।",
  },
  {
    q: "মাসিক চলাকালীন কি ঔষধ খাওয়া যাবে?",
    a: "না, মাসিক চলা অবস্থায় ঔষধ খাওয়া বন্ধ রাখতে হবে। মাসিক শেষ হলে পুনরায় নিয়মিত কোর্স চালিয়ে যেতে হবে।",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-cream py-20 md:py-28">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading align="left" eyebrow="FAQ" title="সচরাচর জিজ্ঞাসিত প্রশ্নাবলী" intro="আরও কিছু জানার থাকলে সরাসরি আমাদের জিজ্ঞেস করুন — আপনার তথ্য সম্পূর্ণ গোপন থাকবে।" />
          <div className="mt-7">
            <WhatsAppButton label="প্রশ্ন করুন WhatsApp-এ" size="sm" />
          </div>
        </div>

        <ul className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.li
                key={f.q}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
                className={`overflow-hidden rounded-3xl ring-1 transition-colors duration-500 ${
                  isOpen ? "bg-white ring-berry-100 shadow-[0_25px_50px_-35px_rgba(187,29,99,0.45)]" : "bg-white/60 ring-leaf-100 hover:bg-white"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left md:p-6"
                >
                  <span className="flex items-center gap-4">
                    <span className={`font-display text-sm font-bold ${isOpen ? "text-berry-600" : "text-leaf-700/50"}`}>
                      ০{["১", "২", "৩"][i]}
                    </span>
                    <span className="font-display text-lg font-bold text-leaf-900 md:text-xl">{f.q}</span>
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={`grid size-10 shrink-0 place-items-center rounded-full transition-colors ${
                      isOpen ? "bg-berry-600 text-white" : "bg-leaf-50 text-leaf-800"
                    }`}
                  >
                    <PlusIcon className="size-5" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ height: { duration: 0.5, ease: EASE }, opacity: { duration: 0.3 } }}
                    >
                      <p className="px-5 pb-6 pl-[3.6rem] leading-relaxed text-muted md:px-6 md:pl-[4.1rem]">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
