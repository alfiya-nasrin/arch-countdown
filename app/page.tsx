import BackgroundExperience from '@/components/BackgroundExperience';
import HeroSection from '@/components/HeroSection';
import ExpertiseSection from '@/components/ExpertiseSection';
import GlobalPresence from '@/components/GlobalPresence';
import AboutSection from '@/components/AboutSection';
import BrandMarquee from '@/components/BrandMarquee';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <BackgroundExperience />
      <HeroSection />
      <ExpertiseSection />
      <GlobalPresence />
      <AboutSection />
      <BrandMarquee />
      <Footer />
    </main>
  );
}
