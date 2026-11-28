"use client";

import { useEffect } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { taka } from "@/lib/site";

/** দাম বদলালে সংখ্যা গড়িয়ে নতুন মানে পৌঁছায় */
export default function AnimatedNumber({ value, className = "" }) {
  const spring = useSpring(value, { stiffness: 120, damping: 22 });
  const text = useTransform(spring, (v) => taka(Math.round(v)));
  useEffect(() => {
    spring.set(value);
  }, [value, spring]);
  return <motion.span className={`tabular-nums ${className}`}>{text}</motion.span>;
}
