"use client";

import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { OrderButton, WhatsAppButton } from "../ui/Buttons";
import {
  DropletIcon,
  FlameIcon,
  WindIcon,
  BoltIcon,
  BatteryIcon,
  CalendarIcon,
  UtensilsIcon,
  BrainIcon,
  HeartIcon,
} from "../ui/Icons";
import { EASE } from "../ui/motion";

const SYMPTOMS = [
  { icon: DropletIcon, t: "অতিরিক্ত স্রাব ও ভেজা ভাব", d: "স্বাভাবিকের তুলনায় অতিরিক্ত সাদা স্রাব হওয়া।" },
  { icon: FlameIcon, t: "তীব্র চুলকানি ও জ্বালাপোড়া", d: "গোপনাঙ্গ ও মূত্রনালীতে সবসময় অস্বস্তিকর চুলকানি, র‍্যাশ ও প্রস্রাবের সময় জ্বালাপোড়া হওয়া।" },
  { icon: WindIcon, t: "দুর্গন্ধ ও অস্বস্তি", d: "সবসময় ভেজা ভাব থাকা ও অস্বাভাবিক দুর্গন্ধ, যা বাইরে চলাফেরায় বিব্রতকর পরিস্থিতির সৃষ্টি করে।" },
  { icon: BoltIcon, t: "কোমর ও তলপেটে ব্যথা", d: "সারাদিন কোমরে ব্যথা, তলপেট বা শ্রোণি অঞ্চলে ভারী হয়ে থাকা, উরু বা পায়ে ব্যথা এবং কাজে মনোযোগ দিতে না পারা।" },
  { icon: BatteryIcon, t: "অতিরিক্ত শারীরিক দুর্বলতা", d: "শরীর ভেতর থেকে নিস্তেজ হয়ে পড়া, মাথাব্যথা, মাথা ঘোরা এবং অল্প কাজেই হাঁপিয়ে যাওয়া।" },
  { icon: CalendarIcon, t: "অনিয়মিত মাসিক ও ব্যথা", d: "মাসিক অনিয়মিত হওয়া, মাসিকের সময় অতিরিক্ত ব্যথা কিংবা মাসিকের মাঝখানে বা সহবাসের পরে রক্তপাত হওয়া।" },
  { icon: UtensilsIcon, t: "হাত-পা জ্বালাপোড়া ও অরুচি", d: "হাত-পায়ে জ্বালাপোড়া এবং ঠিকমতো ক্ষুধা না লাগা বা খাবারের প্রতি অরুচি দেখা দেওয়া।" },
  { icon: BrainIcon, t: "মানসিক অস্থিরতা", d: "মেজাজ খিটখিটে হয়ে যাওয়া এবং সবসময় দুশ্চিন্তা বা অস্থিরতা কাজ করা।" },
  { icon: HeartIcon, t: "দাম্পত্য জীবনে অস্বস্তি", d: "শারীরিক দুর্বলতা ও অস্বস্তির কারণে যৌন আগ্রহ কমে যাওয়া এবং মিলনের সময় ব্যথা বা অস্বস্তি অনুভব করা।" },
];

const bn = ["০১", "০২", "০৩", "০৪", "০৫", "০৬", "০৭", "০৮", "০৯"];

export default function Symptoms() {
  return (
    <section id="symptoms" className="relative bg-cream py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="লক্ষণ মিলিয়ে দেখুন"
          title="আপনি কি নিচের এই সমস্যাগুলোর মধ্যে দিয়ে যাচ্ছেন?"
          intro="অতিরিক্ত ও দীর্ঘমেয়াদী সাদাস্রাব (Leucorrhoea) শুধু একটি সাধারণ শারীরিক সমস্যা নয়, এটি একজন নারীর দৈনন্দিন জীবন ও মানসিক শান্তি নষ্ট করে দেয়। এর ফলে সাধারণত যেসব সমস্যা দেখা দেয়:"
        />

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
        >
          {SYMPTOMS.map(({ icon: Icon, t, d }, i) => (
            <motion.li
              key={t}
              variants={{
                hidden: { opacity: 0, y: 40, scale: 0.97 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } },
              }}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-[0_1px_0_rgba(10,51,32,0.04),0_20px_40px_-30px_rgba(10,51,32,0.35)] ring-1 ring-leaf-100/80 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(187,29,99,0.35)] md:p-7"
            >
              {/* হোভারে ভেতর থেকে রঙিন আভা ছড়ায় */}
              <span
                aria-hidden
                className="absolute -right-10 -top-10 size-40 rounded-full bg-berry-100 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="relative flex items-start justify-between">
                <span className="relative grid size-14 place-items-center rounded-2xl bg-berry-50 text-berry-600 ring-1 ring-berry-100 transition-all duration-500 group-hover:bg-berry-600 group-hover:text-white group-hover:ring-berry-600">
                  <Icon className="size-7 transition-transform duration-500 group-hover:scale-110" />
                </span>
                <span className="font-display text-3xl font-extrabold text-leaf-900/[0.07] transition-colors duration-500 group-hover:text-berry-600/20">
                  {bn[i]}
                </span>
              </div>
              <h3 className="relative mt-5 font-display text-lg font-bold text-leaf-900 md:text-xl">{t}</h3>
              <p className="relative mt-2 leading-relaxed text-muted">{d}</p>
            </motion.li>
          ))}
        </motion.ul>

        {/* অ্যাকশন ব্যান্ড */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative mt-14 overflow-hidden rounded-[32px] bg-gradient-to-br from-berry-600 via-berry-700 to-berry-900 p-8 text-center text-white md:p-12"
        >
          <div aria-hidden className="absolute -left-10 -top-20 size-64 rounded-full bg-white/10 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 right-0 size-72 rounded-full bg-leaf-500/30 blur-3xl" />
          <p className="relative font-display text-2xl font-bold md:text-3xl">আপনার স্বাস্থ্যকে অবহেলা করবেন না</p>
          <p className="relative mx-auto mt-3 max-w-xl text-berry-100">
            সমস্যা যত পুরনো হয়, কষ্ট তত বাড়ে। আজই শুরু করুন প্রাকৃতিক যত্ন।
          </p>
          <div className="relative mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <OrderButton className="bg-white! text-berry-700! hover:bg-berry-50!" />
            <WhatsAppButton label="WhatsApp: 01880442230" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
