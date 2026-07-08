import Header from "./components/Header";
import Hero from "./components/Hero";
import BenefitBar from "./components/BenefitBar";
import ProblemSection from "./components/ProblemSection";
import HifuSection from "./components/HifuSection";
import TreatmentZones from "./components/TreatmentZones";
import PriceTable from "./components/PriceTable";
import FullFacePackages from "./components/FullFacePackages";
import GalleryMockup from "./components/GalleryMockup";
import BookingProcess from "./components/BookingProcess";
import WhyBeautyTime from "./components/WhyBeautyTime";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <div className="min-h-screen bg-cream-light">
      <Header />
      <main>
        <Hero />
        <BenefitBar />
        <ProblemSection />
        <HifuSection />
        <TreatmentZones />
        <PriceTable />
        <FullFacePackages />
        <GalleryMockup />
        <BookingProcess />
        <WhyBeautyTime />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
