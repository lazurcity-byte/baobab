import React, { useState } from 'react';
import { ConstellationBackdrop } from './components/BaobabBrand';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { FeaturesSection } from './components/FeaturesSection';
import { SortingSection } from './components/SortingSection';
import { SecuritySection } from './components/SecuritySection';
import { ComparisonSection } from './components/ComparisonSection';
import { PricingSection } from './components/PricingSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { LicenseModal, GuideModal } from './components/Modals';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  const [licenseOpen, setLicenseOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-[#110a07] text-[#F8FAFC]">
        <ConstellationBackdrop />

        <Navbar />

        <main>
          <HeroSection onOpenLicense={() => setLicenseOpen(true)} />
          <ProblemSection />
          <FeaturesSection />
          <SortingSection />
          <SecuritySection />
          <ComparisonSection />
          <PricingSection onOpenLicense={() => setLicenseOpen(true)} />
        </main>

        <FaqAndFooter onOpenGuide={() => setGuideOpen(true)} />

        <LicenseModal open={licenseOpen} onClose={() => setLicenseOpen(false)} />
        <GuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
      </div>
    </LanguageProvider>
  );
}
