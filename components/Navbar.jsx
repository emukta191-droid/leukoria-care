"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import Logo from "./ui/Logo";
import { WhatsAppButton } from "./ui/Buttons";
import { EASE } from "./ui/motion";

export default function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    // নিচে স্ক্রল করলে লুকায়, উপরে উঠলেই আবার দেখা যায় — কনটেন্টের জন্য বেশি জায়গা
    setHidden(y > 640 && y > prev + 4);
    if (y < prev - 4) setHidden(false);
  });

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: hidden ? -100 : 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "bg-cream/80 shadow-[0_8px_30px_-18px_rgba(10,51,32,0.35)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-transparent"
        }`}
      >
        <nav className="container-x flex h-[72px] items-center justify-between gap-4">
          <Logo />
          <div className="flex items-center gap-3">
            <a
              href="#order"
              className="hidden rounded-full px-4 py-2 text-sm font-semibold text-leaf-800 transition-colors hover:bg-leaf-50 md:inline-flex"
            >
              অর্ডার ফর্ম
            </a>
            <span className="sm:hidden">
              <WhatsAppButton size="sm" label="অর্ডার" />
            </span>
            <span className="hidden sm:block">
              <WhatsAppButton size="sm" label="WhatsApp অর্ডার: 01880442230" />
            </span>
          </div>
        </nav>
        <motion.div
          style={{ scaleX: progress }}
          className="h-[2px] origin-left bg-gradient-to-r from-leaf-500 via-berry-500 to-berry-600"
        />
      </div>
    </motion.header>
  );
}
