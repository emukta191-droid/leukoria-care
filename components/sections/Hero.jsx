"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { OrderButton, WhatsAppButton } from "../ui/Buttons";
import { LeafIcon, CashIcon, ShieldIcon, SparkleIcon } from "../ui/Icons";
import Particles from "../ui/Particles";
import { EASE } from "../ui/motion";

/**
 * তিনটি "দৃশ্য" — কম্বো / সিরাপ / ট্যাবলেট।
 * প্রতিটি দৃশ্যে বোতল দুটি একই স্টেজে স্প্রিং দিয়ে নতুন জায়গায় সরে যায় (morph),
 * পেছনের বড় শব্দ ও আলোর রং বদলায় — ইউজার মনে করে একটাই জীবন্ত দৃশ্য।
 */
const SCENES = [
  {
    id: "combo",
    tab: "কম্বো কোর্স",
    word: "CARE",
    glow: "rgba(214, 51, 122, 0.30)",
    glow2: "rgba(47, 158, 91, 0.28)",
    caption: "সিরাপ + ট্যাবলেট — ডাবল অ্যাকশন",
    syrup: { x: "36%", scale: 1, opacity: 1, rotate: 2 },
    tablet: { x: "-62%", scale: 1, opacity: 1, rotate: -3 },
  },
  {
    id: "syrup",
    tab: "সিরাপ",
    word: "SYRUP",
    glow: "rgba(214, 51, 122, 0.38)",
    glow2: "rgba(241, 155, 191, 0.35)",
    caption: "আয়ুর্বেদিক সিরাপ • ২০০ মি.লি.",
    syrup: { x: "0%", scale: 1.06, opacity: 1, rotate: 0 },
    tablet: { x: "-210%", scale: 0.7, opacity: 0, rotate: -12 },
  },
  {
    id: "tablet",
    tab: "ট্যাবলেট",
    word: "TABLET",
    glow: "rgba(47, 158, 91, 0.34)",
    glow2: "rgba(232, 184, 74, 0.28)",
    caption: "আয়ুর্বেদিক ট্যাবলেট • ৩০টি",
    syrup: { x: "170%", scale: 0.7, opacity: 0, rotate: 12 },
    tablet: { x: "0%", scale: 1.42, opacity: 1, rotate: 0 },
  },
];

const AUTOPLAY_MS = 5200;
const spring = { type: "spring", stiffness: 70, damping: 16, mass: 0.9 };

const HEADLINE = ["দীর্ঘদিনের", "সাদাস্রাব", "ও", "গোপনাঙ্গের", "অস্বস্তি", "থেকে", "মুক্তি", "পান"];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const scene = SCENES[index];
  const stageRef = useRef(null);

  // অটো-প্লে: ইউজার হোভার/ট্যাপ করলে থামে
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % SCENES.length), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, paused]);

  // মাউস প্যারালাক্স (শুধু ডেস্কটপ মাউসে)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const rotX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const wordX = useTransform(sx, [-0.5, 0.5], [28, -28]);
  const wordY = useTransform(sy, [-0.5, 0.5], [14, -14]);
  const glowX = useTransform(sx, [-0.5, 0.5], [-30, 30]);

  const onMove = (e) => {
    if (e.pointerType !== "mouse" || !stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
    setPaused(false);
  };

  return (
    <section id="top" className="grain relative isolate overflow-hidden bg-cream pt-[96px] pb-14 md:pt-[120px] md:pb-24">
      {/* ব্যাকগ্রাউন্ড আলো — দৃশ্য অনুযায়ী রং বদলায় */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        animate={{
          background: `radial-gradient(60% 55% at 72% 45%, ${scene.glow} 0%, transparent 70%), radial-gradient(40% 40% at 88% 85%, ${scene.glow2} 0%, transparent 70%), radial-gradient(50% 50% at 8% 10%, rgba(47,158,91,0.10) 0%, transparent 70%)`,
        }}
        transition={{ duration: 1.4, ease: EASE }}
      />
      <Particles count={18} />

      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        {/* ---------- বাম: শিরোনাম ---------- */}
        <div className="relative z-10 order-1">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-leaf-700 shadow-sm ring-1 ring-leaf-100 backdrop-blur"
          >
            <LeafIcon className="size-4 text-leaf-500" />
            ১০০% আয়ুর্বেদিক • Herbal Care for Women
          </motion.div>

          <h1 className="mt-5 font-display text-[2rem] leading-[1.45] font-extrabold text-leaf-900 sm:text-[2.5rem] lg:text-[3.1rem] lg:leading-[1.38]">
            <span className="sr-only">
              দীর্ঘদিনের সাদাস্রাব (Leucorrhoea) ও গোপনাঙ্গের অস্বস্তি থেকে মুক্তি পান সম্পূর্ণ প্রাকৃতিক উপায়ে!
            </span>
            <span aria-hidden>
              {HEADLINE.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, ease: EASE, delay: 0.3 + i * 0.06 }}
                  >
                    {w}
                    {i === 1 && <span className="ml-1 align-middle font-body text-base font-semibold text-muted md:text-lg"> (Leucorrhoea)</span>}
                    &nbsp;
                  </motion.span>
                </span>
              ))}
              <span className="relative inline-block overflow-hidden pb-3 align-bottom">
                <motion.span
                  className="inline-block bg-gradient-to-r from-berry-600 to-berry-500 bg-clip-text text-transparent"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.3 + HEADLINE.length * 0.06 }}
                >
                  সম্পূর্ণ প্রাকৃতিক উপায়ে!
                </motion.span>
                <svg className="absolute -bottom-0 left-0 h-3 w-full text-berry-300" viewBox="0 0 300 12" preserveAspectRatio="none">
                  <motion.path
                    d="M2 9 C 60 2, 140 2, 298 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, ease: EASE, delay: 1.1 }}
                  />
                </svg>
              </span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.95 }}
            className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-muted md:text-lg"
          >
            কোনো প্রকার পার্শ্বপ্রতিক্রিয়া ছাড়াই ভেতর থেকে সমস্যার মূল কারণ দূর করতে ব্যবহার করুন{" "}
            <strong className="font-semibold text-leaf-800">Leukoria Care (আয়ুর্বেদিক সিরাপ ও ট্যাবলেট)</strong>-এর কার্যকরী কম্বো
            কোর্স। সুস্থ থাকুন, ফিরে পান আপনার স্বাভাবিক আত্মবিশ্বাস।
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.1 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <OrderButton />
            <WhatsAppButton label="WhatsApp-এ অর্ডার করুন" variant="outline" />
          </motion.div>

          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 1.3 } } }}
            className="mt-8 grid grid-cols-3 gap-2 sm:max-w-lg sm:gap-3"
          >
            {[
              { icon: CashIcon, t: "ক্যাশ অন ডেলিভারি" },
              { icon: ShieldIcon, t: "গোপনীয় প্যাকিং" },
              { icon: LeafIcon, t: "স্টেরয়েড মুক্ত" },
            ].map(({ icon: Icon, t }) => (
              <motion.li
                key={t}
                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
                className="flex flex-col items-center gap-1.5 rounded-2xl bg-white/70 px-2 py-3 text-center text-[0.8rem] font-semibold text-leaf-800 ring-1 ring-leaf-100 backdrop-blur sm:flex-row sm:px-3 sm:text-left sm:text-sm"
              >
                <Icon className="size-5 shrink-0 text-berry-600" />
                {t}
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* ---------- ডান: জীবন্ত প্রোডাক্ট স্টেজ ---------- */}
        <div
          ref={stageRef}
          onPointerMove={onMove}
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={onLeave}
          className="relative order-2 [perspective:1200px]"
        >
          <div className="relative mx-auto aspect-[1/1.02] w-full max-w-[540px]">
            {/* আলোর বৃত্ত ও ঘূর্ণায়মান রিং */}
            <motion.div
              style={{ x: glowX }}
              animate={{ background: `radial-gradient(circle, ${scene.glow} 0%, transparent 65%)` }}
              transition={{ duration: 1.2 }}
              className="absolute inset-[12%] rounded-full blur-2xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, rotate: 360 }}
              transition={{ opacity: { duration: 1.2, delay: 0.4 }, scale: { duration: 1.2, delay: 0.4, ease: EASE }, rotate: { duration: 60, ease: "linear", repeat: Infinity } }}
              className="absolute inset-[8%] rounded-full border border-dashed border-leaf-700/15"
            />
            <div className="absolute inset-[20%] rounded-full border border-white/70" />

            {/* বড় শব্দ — Elysian-স্টাইল ব্যাকড্রপ */}
            <motion.div style={{ x: wordX, y: wordY }} className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={scene.word} className="flex select-none" aria-hidden>
                  {scene.word.split("").map((ch, i) => (
                    <motion.span
                      key={i}
                      initial={{ y: 60, opacity: 0, filter: "blur(10px)" }}
                      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                      exit={{ y: -40, opacity: 0, filter: "blur(10px)", transition: { duration: 0.35, delay: i * 0.025 } }}
                      transition={{ duration: 0.9, ease: EASE, delay: 0.15 + i * 0.05 }}
                      className="font-display text-[clamp(5rem,24vw,10.5rem)] leading-none font-extrabold tracking-tight text-white [text-shadow:0_20px_60px_rgba(150,21,79,0.18)] [-webkit-text-stroke:1.5px_rgba(15,74,43,0.10)]"
                    >
                      {ch}
                    </motion.span>
                  ))}
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* বোতলগুলো */}
            <motion.div style={{ rotateX: rotX, rotateY: rotY }} className="absolute inset-0 [transform-style:preserve-3d]">
              <motion.div
                initial={{ opacity: 0, y: 80, filter: "blur(14px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1.3, ease: EASE, delay: 0.35 }}
                className="absolute inset-x-0 top-[6%] bottom-[9%]"
              >
               <div className="absolute inset-0 flex items-end justify-center animate-float">
                <Bottle
                  src="/images/syrup.webp"
                  alt="Leukoria Care আয়ুর্বেদিক সিরাপ ২০০ মি.লি."
                  w={367}
                  h={1000}
                  state={scene.syrup}
                  heightClass="h-[94%]"
                  z={1}
                />
                <Bottle
                  src="/images/tablet.webp"
                  alt="Leukoria Care আয়ুর্বেদিক ট্যাবলেট ৩০টি"
                  w={376}
                  h={679}
                  state={scene.tablet}
                  heightClass="h-[52%]"
                  z={2}
                />
               </div>
              </motion.div>
            </motion.div>

            {/* ভাসমান চিপ */}
            <FloatingChip className="left-0 top-[18%] sm:-left-2" delay={1.5}>
              <SparkleIcon className="size-4 text-gold" /> পার্শ্বপ্রতিক্রিয়ামুক্ত
            </FloatingChip>
            <FloatingChip className="right-0 bottom-[22%] sm:-right-2" delay={1.7} alt>
              <LeafIcon className="size-4 text-leaf-500" /> ভেষজ মূল, ফল ও খনিজ
            </FloatingChip>

            {/* ক্যাপশন */}
            <div className="absolute inset-x-0 bottom-0 flex justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={scene.caption}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="text-sm font-semibold text-leaf-800/80"
                >
                  {scene.caption}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* দৃশ্য বদলের ট্যাব — অটো-প্লে প্রগ্রেসসহ */}
          <div className="mt-5 flex justify-center">
            <div role="tablist" aria-label="প্রোডাক্ট দেখুন" className="relative flex gap-1 rounded-full bg-white/80 p-1.5 shadow-[0_10px_30px_-15px_rgba(10,51,32,0.4)] ring-1 ring-leaf-100 backdrop-blur">
              {SCENES.map((s, i) => {
                const active = i === index;
                return (
                  <button
                    key={s.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setIndex(i);
                      setPaused(true);
                    }}
                    className={`relative overflow-hidden rounded-full px-4 py-2 text-sm font-semibold transition-colors sm:px-5 ${
                      active ? "text-white" : "text-leaf-800 hover:text-berry-600"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="hero-tab"
                        className="absolute inset-0 rounded-full bg-leaf-800"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {active && !paused && (
                      <motion.span
                        key={`p-${index}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                        className="absolute inset-x-3 bottom-1 h-[2px] origin-left rounded-full bg-berry-300"
                      />
                    )}
                    <span className="relative">{s.tab}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* নিচে স্ক্রল ইঙ্গিত */}
      <motion.a
        href="#about"
        aria-label="নিচে স্ক্রল করুন"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-leaf-800/25 pt-2">
          <motion.span
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="size-1.5 rounded-full bg-berry-600"
          />
        </span>
      </motion.a>
    </section>
  );
}

function Bottle({ src, alt, w, h, state, heightClass, z }) {
  return (
    <motion.div
      className={`absolute bottom-0 flex ${heightClass} items-end justify-center`}
      style={{ zIndex: z, transformOrigin: "50% 100%" }}
      animate={state}
      transition={spring}
    >
      <Image
        src={src}
        alt={alt}
        width={w}
        height={h}
        priority
        className="h-full w-auto drop-shadow-[0_30px_35px_rgba(10,51,32,0.28)]"
      />
      {/* মেঝের ছায়া */}
      <span className="absolute -bottom-3 left-1/2 h-5 w-[80%] -translate-x-1/2 rounded-[50%] bg-leaf-900/25 blur-md" />
    </motion.div>
  );
}

function FloatingChip({ children, className = "", delay = 0, alt = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className={`absolute z-10 ${className}`}
    >
      <div
        className={`flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-2 text-xs font-semibold text-leaf-800 shadow-[0_12px_30px_-12px_rgba(10,51,32,0.35)] ring-1 ring-leaf-100 backdrop-blur sm:text-sm ${
          alt ? "animate-[float_8s_ease-in-out_infinite_reverse]" : "animate-float"
        }`}
      >
        {children}
      </div>
    </motion.div>
  );
}
