import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { ExpertiseSection } from '@/components/ExpertiseSection';
import { ProactiveSection } from '@/components/ProactiveSection';
import { ClientsSection } from '@/components/ClientsSection';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <HeroSection />
        <ExpertiseSection />
        <ProactiveSection />
        <ClientsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
