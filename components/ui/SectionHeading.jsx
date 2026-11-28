"use client";

import { motion } from "framer-motion";
import { EASE } from "./motion";

export default function SectionHeading({ eyebrow, title, intro, align = "center", tone = "light" }) {
  const center = align === "center";
  const dark = tone === "dark";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-sm font-semibold ${
            dark ? "bg-white/10 text-leaf-100 ring-1 ring-white/15" : "bg-berry-50 text-berry-600 ring-1 ring-berry-100"
          }`}
        >
          <span className="size-1.5 rounded-full bg-current" />
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
        className={`mt-4 font-display text-[1.75rem] leading-[1.35] font-bold text-balance md:text-[2.5rem] ${
          dark ? "text-white" : "text-leaf-900"
        }`}
      >
        {title}
      </motion.h2>
      {intro && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
          className={`mt-4 text-[1.05rem] leading-relaxed md:text-lg ${dark ? "text-leaf-100/85" : "text-muted"}`}
        >
          {intro}
        </motion.p>
      )}
    </div>
  );
}
