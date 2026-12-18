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
import { DownloadModal, LicenseModal, GuideModal } from './components/Modals';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [licenseOpen, setLicenseOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-[#0B132B] text-[#F8FAFC]">
        <ConstellationBackdrop />

        <Navbar onOpenDownload={() => setDownloadOpen(true)} />

        <main>
          <HeroSection
            onOpenDownload={() => setDownloadOpen(true)}
            onOpenLicense={() => setLicenseOpen(true)}
          />
          <ProblemSection />
          <FeaturesSection />
          <SortingSection />
          <SecuritySection />
          <ComparisonSection />
          <PricingSection
            onOpenDownload={() => setDownloadOpen(true)}
            onOpenLicense={() => setLicenseOpen(true)}
          />
        </main>

        <FaqAndFooter
          onOpenGuide={() => setGuideOpen(true)}
          onOpenDownload={() => setDownloadOpen(true)}
        />

        <DownloadModal open={downloadOpen} onClose={() => setDownloadOpen(false)} />
        <LicenseModal open={licenseOpen} onClose={() => setLicenseOpen(false)} />
        <GuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
      </div>
    </LanguageProvider>
  );
}
