import { LeafIcon } from "../ui/Icons";

const ITEMS = [
  "১০০% ভেষজ ও প্রাকৃতিক উপাদান",
  "ক্যাশ অন ডেলিভারি",
  "সম্পূর্ণ গোপনীয় প্যাকিং",
  "সারাদেশে ২–৩ দিনে হোম ডেলিভারি",
  "কেমিক্যাল ও স্টেরয়েড মুক্ত",
  "পতঙ্গাসব ফর্মুলাসমৃদ্ধ",
];

export default function TrustMarquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="relative -rotate-1 bg-leaf-800 py-4 text-leaf-50 shadow-[0_20px_40px_-25px_rgba(10,51,32,0.7)]">
      <div className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="flex shrink-0 animate-marquee items-center gap-10 pr-10 group-hover:[animation-play-state:paused]">
          {row.map((t, i) => (
            <li key={i} className="flex items-center gap-3 whitespace-nowrap text-[0.95rem] font-semibold md:text-base">
              <LeafIcon className="size-4 text-leaf-300" />
              {t}
            </li>
          ))}
        </ul>
        <ul aria-hidden className="flex shrink-0 animate-marquee items-center gap-10 pr-10 group-hover:[animation-play-state:paused]">
          {row.map((t, i) => (
            <li key={i} className="flex items-center gap-3 whitespace-nowrap text-[0.95rem] font-semibold md:text-base">
              <LeafIcon className="size-4 text-leaf-300" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
