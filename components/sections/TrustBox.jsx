"use client";

import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { PackageIcon, CashIcon, TruckIcon } from "../ui/Icons";
import { EASE } from "../ui/motion";

const ITEMS = [
  {
    icon: PackageIcon,
    t: "সম্পূর্ণ গোপনীয় প্যাকিং",
    d: "পার্সেলের প্যাকেটের গায়ে ওষুধের নাম বা ভেতরে কী আছে তা লেখা থাকবে না। তাই পরিবার বা ডেলিভারি ম্যানের সামনে কোনো বিব্রতকর পরিস্থিতিতে পড়তে হবে না।",
  },
  {
    icon: CashIcon,
    t: "ক্যাশ অন ডেলিভারি",
    d: "আগে একটি টাকাও দিতে হবে না। পণ্য হাতে পেয়ে চেক করে তারপর ডেলিভারি ম্যানকে টাকা পরিশোধ করবেন।",
  },
  {
    icon: TruckIcon,
    t: "সারাদেশে হোম ডেলিভারি",
    d: "বাংলাদেশের যেকোনো প্রান্তে ২ থেকে ৩ দিনের মধ্যে নিরাপদ হোম ডেলিভারি।",
  },
];

export default function TrustBox() {
  return (
    <section id="trust" className="relative bg-gradient-to-b from-cream to-leaf-50/70 pb-20 md:pb-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[36px] bg-white p-7 shadow-[0_40px_80px_-50px_rgba(10,51,32,0.5)] ring-1 ring-leaf-100 md:p-14">
          <div aria-hidden className="absolute -right-20 -top-20 size-72 rounded-full bg-leaf-100/70 blur-3xl" />
          <SectionHeading eyebrow="আমাদের প্রতিশ্রুতি" title="আপনার গোপনীয়তা ও আমাদের বিশেষ নিশ্চয়তা" intro="আমরা আপনার প্রাইভেসিকে সর্বোচ্চ সম্মান করি।" />

          <div className="relative mt-12 grid gap-5 md:grid-cols-3">
            {ITEMS.map(({ icon: Icon, t, d }, i) => (
              <motion.div
                key={t}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: EASE, delay: i * 0.12 }}
                className="group relative rounded-3xl bg-cream p-6 text-center ring-1 ring-leaf-100 transition-colors duration-500 hover:bg-leaf-800 md:p-8"
              >
                <span className="relative mx-auto grid size-16 place-items-center">
                  <span className="absolute inset-0 rounded-full bg-leaf-500/20 animate-ping-slow" style={{ animationDelay: `${i * 0.6}s` }} />
                  <span className="relative grid size-16 place-items-center rounded-full bg-leaf-600 text-white transition-colors duration-500 group-hover:bg-berry-500">
                    <Icon className="size-7" />
                  </span>
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-leaf-900 transition-colors duration-500 group-hover:text-white">{t}</h3>
                <p className="mt-3 leading-relaxed text-muted transition-colors duration-500 group-hover:text-leaf-50/80">{d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
