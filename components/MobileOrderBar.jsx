"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WhatsAppIcon, ArrowIcon, PhoneIcon } from "./ui/Icons";
import { telLink, waLink } from "@/lib/site";
import { EASE } from "./ui/motion";

/**
 * মোবাইলে হিরো পার হলেই নিচে স্টিকি অর্ডার বার আসে,
 * অর্ডার ফর্ম স্ক্রিনে এলে সরে যায় — যাতে ফর্ম ঢেকে না যায়।
 * ডেস্কটপে এর বদলে ভাসমান WhatsApp বাটন।
 */
export default function MobileOrderBar() {
  const [pastHero, setPastHero] = useState(false);
  const [orderVisible, setOrderVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const target = document.getElementById("order");
    const io = target
      ? new IntersectionObserver(([en]) => setOrderVisible(en.isIntersecting), { threshold: 0.01 })
      : null;
    if (target) io.observe(target);
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  const show = pastHero && !orderVisible;

  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ y: 110 }}
            animate={{ y: 0 }}
            exit={{ y: 110 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-leaf-100 bg-white/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-15px_rgba(10,51,32,0.35)] backdrop-blur-xl md:hidden"
          >
            <div className="flex gap-2">
              <a href={telLink} aria-label="কল করুন" className="grid size-[52px] shrink-0 place-items-center rounded-2xl bg-leaf-50 text-leaf-800 ring-1 ring-leaf-100">
                <PhoneIcon className="size-5" />
              </a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid size-[52px] shrink-0 place-items-center rounded-2xl bg-[#25D366] text-white">
                <WhatsAppIcon className="size-6" />
              </a>
              <a href="#order" className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-berry-600 font-display text-lg font-bold text-white shadow-[0_10px_25px_-10px_rgba(187,29,99,0.8)]">
                এখনই অর্ডার করুন <ArrowIcon className="size-5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ডেস্কটপ: ভাসমান WhatsApp */}
      <AnimatePresence>
        {pastHero && (
          <motion.a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp-এ অর্ডার করুন"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.08 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="fixed bottom-6 right-6 z-40 hidden size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_15px_35px_-10px_rgba(37,211,102,0.8)] md:grid"
          >
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping-slow" />
            <WhatsAppIcon className="relative size-7" />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
