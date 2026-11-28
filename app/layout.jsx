import { Hind_Siliguri, Noto_Serif_Bengali } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

const serifBn = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["600", "700", "800"],
  variable: "--font-serif-bn",
  display: "swap",
});

export const metadata = {
  title: "Leukoria Care — সাদাস্রাবের প্রাকৃতিক আয়ুর্বেদিক কম্বো কোর্স",
  description:
    "দীর্ঘদিনের সাদাস্রাব (Leucorrhoea) ও গোপনাঙ্গের অস্বস্তিতে Leukoria Care আয়ুর্বেদিক সিরাপ ও ট্যাবলেট। ক্যাশ অন ডেলিভারি, গোপনীয় প্যাকিং, সারাদেশে হোম ডেলিভারি।",
  openGraph: {
    title: "Leukoria Care — Herbal Care for Women",
    description: "আয়ুর্বেদিক সিরাপ ও ট্যাবলেটের কম্বো কোর্স। ক্যাশ অন ডেলিভারি।",
    images: ["/images/real-combo.webp"],
    locale: "bn_BD",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#0f4a2b",
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn" className={`${hind.variable} ${serifBn.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
