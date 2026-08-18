import HeroSection from './_components/HeroSection';
import AboutSection from './_components/AboutSection';
import IndustriesSection from './_components/IndustriesSection';
import CloudPlatformSection from './_components/CloudPlatformSection';
import WhyChooseSection from './_components/WhyChooseSection';
import ExpertsSection from './_components/expert/ExpertsSection';
import SecurityAndComplianceSection from './_components/SecurityAndComplianceSection';
import FaqSection from '@/components/shared/FaqSection';
import BlogsSection from './_components/BlogsSection';
import CloudStorage from './_components/CloudStorage';

export default function LandingPage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <IndustriesSection />
      <CloudPlatformSection />
      <CloudStorage/>
      <WhyChooseSection />
      <ExpertsSection />
      <SecurityAndComplianceSection />
      <FaqSection />
      <BlogsSection />
    </main>
  );
}
