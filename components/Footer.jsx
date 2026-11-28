import Logo from "./ui/Logo";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "./ui/Icons";
import { SITE, telLink, waLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-leaf-900 pb-28 pt-14 text-leaf-50/80 md:pb-10">
      <div className="container-x">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-10 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-block rounded-2xl bg-white/95 px-3 py-2">
              <Logo />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">Healthy Woman… Happy Life… — নারীর সুস্থতায় প্রকৃতির যত্ন।</p>
          </div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <PinIcon className="size-5 text-leaf-300" /> {SITE.address}
            </li>
            <li>
              <a href={telLink} className="flex items-center gap-3 transition-colors hover:text-white">
                <PhoneIcon className="size-5 text-leaf-300" /> হটলাইন: {SITE.phone}
              </a>
            </li>
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-white">
                <WhatsAppIcon className="size-5 text-[#25D366]" /> WhatsApp অর্ডার: {SITE.phone}
              </a>
            </li>
          </ul>
        </div>
        <p className="mt-8 text-xs leading-relaxed text-leaf-50/50">
          ফলাফল ব্যক্তিভেদে ভিন্ন হতে পারে। এই পণ্য রোগ নির্ণয় বা চিকিৎসকের পরামর্শের বিকল্প নয় — জটিল বা দীর্ঘস্থায়ী লক্ষণে স্ত্রীরোগ বিশেষজ্ঞের পরামর্শ নিন।
        </p>
        <p className="mt-4 text-xs text-leaf-50/50">© {new Date().getFullYear()} Leukoria Care. সর্বস্বত্ব সংরক্ষিত।</p>
      </div>
    </footer>
  );
}
