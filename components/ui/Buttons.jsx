"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { WhatsAppIcon, ArrowIcon } from "./Icons";
import { SITE, waLink } from "@/lib/site";

/** কার্সরের দিকে সামান্য টেনে আসে — ডেস্কটপে প্রিমিয়াম অনুভূতি, মোবাইলে কোনো প্রভাব নেই */
function useMagnet(strength = 0.25) {
  const ref = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const onMove = (e) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };
  return { ref, style: { x, y }, onPointerMove: onMove, onPointerLeave: onLeave };
}

export function OrderButton({ children = "এখনই অর্ডার করুন", className = "", size = "lg" }) {
  const magnet = useMagnet();
  const pad = size === "lg" ? "px-7 py-4 text-[1.05rem]" : "px-5 py-3 text-base";
  return (
    <motion.a
      href="#order"
      {...magnet}
      whileTap={{ scale: 0.96 }}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-berry-600 font-semibold text-white shadow-[0_12px_30px_-10px_rgba(187,29,99,0.65)] transition-colors hover:bg-berry-700 ${pad} ${className}`}
    >
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-shine" />
      <span className="relative">{children}</span>
      <ArrowIcon className="relative size-5 transition-transform duration-300 group-hover:translate-x-1" />
    </motion.a>
  );
}

export function WhatsAppButton({ label, className = "", size = "lg", variant = "solid" }) {
  const magnet = useMagnet(0.2);
  const pad = size === "lg" ? "px-6 py-4 text-[1.05rem]" : "px-4 py-2.5 text-sm";
  const look =
    variant === "solid"
      ? "bg-[#25D366] text-white hover:bg-[#1fb857] shadow-[0_12px_30px_-12px_rgba(37,211,102,0.7)]"
      : "bg-white text-leaf-800 ring-1 ring-leaf-100 hover:ring-[#25D366] hover:text-[#128C7E]";
  return (
    <motion.a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      {...magnet}
      whileTap={{ scale: 0.96 }}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-colors ${pad} ${look} ${className}`}
    >
      <WhatsAppIcon className={size === "lg" ? "size-5" : "size-4"} />
      <span>{label ?? `WhatsApp: ${SITE.phone}`}</span>
    </motion.a>
  );
}
