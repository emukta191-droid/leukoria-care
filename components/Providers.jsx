"use client";

import { MotionConfig } from "framer-motion";

/** যাদের ডিভাইসে "Reduce motion" চালু, তাদের জন্য এনিমেশন আপনাআপনি হালকা হয়ে যাবে */
export default function Providers({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
