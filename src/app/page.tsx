import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsAndPartners from "./components/StatsAndPartners";
import AccredianEdge from "./components/AccredianEdge";
import DomainExpertise from "./components/DomainExpertise";
import CourseSegmentation from "./components/CourseSegmentation";
import StrategicSkillEnhancement from "./components/StrategicSkillEnhancement";
import CATFramework from "./components/CATFramework";
import DeliverResults from "./components/DeliverResults";
import FAQSection from "./components/FAQSection";
import TestimonialsCTA from "./components/TestimonialsCTA";
import Footer from "./components/Footer";
import LeadCapture from "./components/LeadCapture";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* ABOVE THE FOLD */}
      <section id="home" className="scroll-mt-20">
        <Hero />
      </section>

      <section id="stats" className="scroll-mt-20 relative">
        <StatsAndPartners />
        
      </section>

      {/* BELOW THE FOLD - CORE FEATURES */}
      <section id="edge" className="scroll-mt-20">
        <AccredianEdge />
      </section>

       <section id="clients" className="scroll-mt-20">
      <DomainExpertise />
      </section>

      
      <StrategicSkillEnhancement />

      {/* FRAMEWORK & DELIVERY */}
      <section id="cat" className="scroll-mt-20">
        <CATFramework />
      </section>

      <section id="how-it-works" className="scroll-mt-20">
        <DeliverResults />
      </section>

      <CourseSegmentation />

      {/* PROOF & ACTION */}
      <section id="testimonials" className="scroll-mt-20">
        <TestimonialsCTA />
      </section>

      {/* NEW LEAD CAPTURE FORM */}
      <LeadCapture />

      <section id="faqs" className="scroll-mt-20">
        <FAQSection />
      </section>

      <Footer />
    </main>
  );
}