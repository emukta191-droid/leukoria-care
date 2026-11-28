/** পুরো সাইটে একই রকম মোশন-ভাষা রাখার জন্য শেয়ার্ড ইজিং ও ভ্যারিয়েন্ট */

export const EASE = [0.16, 1, 0.3, 1]; // out-expo — নরম কিন্তু দৃঢ় থামা
export const EASE_IN_OUT = [0.65, 0, 0.35, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: EASE },
  },
};

export const stagger = (gap = 0.08, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

export const viewportOnce = { once: true, amount: 0.25 };
