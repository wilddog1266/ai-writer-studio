import './index.css';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { FeaturesSection } from './components/sections/FeaturesSection';
import { AIChatDemo } from './components/sections/AIChatDemo';
import { TemplatesSection } from './components/sections/TemplatesSection';
import { DashboardSection } from './components/sections/DashboardSection';
import { HistorySection } from './components/sections/HistorySection';
import { AnalyticsSection } from './components/sections/AnalyticsSection';
import { PricingSection } from './components/sections/PricingSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { FAQSection } from './components/sections/FAQSection';
import { CTASection } from './components/sections/CTASection';

function App() {
  return (
    <div className="min-h-screen bg-[#020203] text-[#EDEDEF]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Navbar />
      <main>
        <HeroSection />
        <div className="section-divider" />
        <div className="section-alt">
          <FeaturesSection />
        </div>
        <div className="section-divider" />
        <AIChatDemo />
        <div className="section-divider" />
        <div className="section-alt">
          <TemplatesSection />
        </div>
        <div className="section-divider" />
        <DashboardSection />
        <div className="section-divider" />
        <div className="section-alt">
          <HistorySection />
        </div>
        <div className="section-divider" />
        <AnalyticsSection />
        <div className="section-divider" />
        <div className="section-alt">
          <PricingSection />
        </div>
        <div className="section-divider" />
        <TestimonialsSection />
        <div className="section-divider" />
        <div className="section-alt">
          <FAQSection />
        </div>
        <div className="section-divider" />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
