import Image from "next/image";

export default function Logo({ light = false, className = "" }) {
  return (
    <a href="#top" className={`group flex items-center gap-2.5 ${className}`} aria-label="Leukoria Care — হোম">
      <span className="relative grid size-11 place-items-center rounded-full bg-white shadow-sm ring-1 ring-leaf-100 transition-transform duration-500 group-hover:rotate-[-8deg]">
        <Image src="/images/emblem.webp" alt="" width={34} height={20} className="h-auto w-[34px]" priority />
      </span>
      <span className="leading-none">
        <span className={`block whitespace-nowrap font-display text-[1.05rem] font-extrabold tracking-wide sm:text-[1.15rem] ${light ? "text-white" : "text-leaf-800"}`}>
          LEUKORIA <span className={light ? "text-berry-300" : "text-berry-600"}>CARE</span>
        </span>
        <span className={`mt-1 block whitespace-nowrap text-[0.62rem] tracking-[0.16em] uppercase sm:text-[0.7rem] ${light ? "text-leaf-100/70" : "text-muted"}`}>
          Herbal Care for Women
        </span>
      </span>
    </a>
  );
}
