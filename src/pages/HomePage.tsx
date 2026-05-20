import Header from "../components/Header";
import Hero from "../components/Hero";
import ArticlesSection from "../components/ArticlesSection";
import FeaturesSection from "../components/FeaturesSection";
import StatsSection from "../components/StatsSection";
import DiscussionsSection from "../components/DiscussionsSection";
import AutomationSection from "../components/AutomationSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#1C1C1C] overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <ArticlesSection />
        <FeaturesSection />
        <StatsSection />
        <DiscussionsSection />
        <AutomationSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
