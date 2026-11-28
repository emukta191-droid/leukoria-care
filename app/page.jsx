import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import TrustMarquee from "@/components/sections/TrustMarquee";
import AboutLeucorrhoea from "@/components/sections/AboutLeucorrhoea";
import Symptoms from "@/components/sections/Symptoms";
import DoubleAction from "@/components/sections/DoubleAction";
import Products from "@/components/sections/Products";
import Dosage from "@/components/sections/Dosage";
import Faq from "@/components/sections/Faq";
import TrustBox from "@/components/sections/TrustBox";
import OrderSection from "@/components/sections/OrderSection";
import Footer from "@/components/Footer";
import MobileOrderBar from "@/components/MobileOrderBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <TrustMarquee />
        <AboutLeucorrhoea />
        <Symptoms />
        <DoubleAction />
        <Products />
        <Dosage />
        <Faq />
        <TrustBox />
        <OrderSection />
      </main>
      <Footer />
      <MobileOrderBar />
    </>
  );
}
