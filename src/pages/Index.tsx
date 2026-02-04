import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import ProblemSection from "@/components/landing/ProblemSection";
import CoreIdeaSection from "@/components/landing/CoreIdeaSection";
import PhilosophySection from "@/components/landing/PhilosophySection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import DashboardPreview from "@/components/landing/DashboardPreview";
import AnalyticsSection from "@/components/landing/AnalyticsSection";
import ComparisonSection from "@/components/landing/ComparisonSection";
import AboutPrototype from "@/components/landing/AboutPrototype";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Add padding for fixed navbar */}
      <main className="pt-16">
        <HeroSection />
        <ProblemSection />
        <CoreIdeaSection />
        <section id="philosophy">
          <PhilosophySection />
        </section>
        <FeaturesSection />
        <section id="how-it-works">
          <HowItWorksSection />
        </section>
        <section id="dashboard">
          <DashboardPreview />
        </section>
        <section id="analytics">
          <AnalyticsSection />
        </section>
        <ComparisonSection />
        <AboutPrototype />
        <FinalCTA />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
