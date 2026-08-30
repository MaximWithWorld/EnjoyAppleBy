import Header from "./components/Header";
import Hero from "./components/Hero";
import PriceSection from "./components/PriceSection";
import FormatSection from "./components/FormatSection";
import LeadSection from "./components/LeadSection";
import Contacts from "./components/Contacts";

export default function Home() {
  return (
    <div className="bg-white text-[#1d1d1f]">
      <Header />
      <Hero />
      <PriceSection />
      <FormatSection />
      <LeadSection />
      <Contacts />
    </div>
  );
}
