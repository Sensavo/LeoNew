import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { IntelligenceSection } from '@/components/IntelligenceSection';
import { PersistenceSection } from '@/components/PersistenceSection';
import { ClientsSection } from '@/components/ClientsSection';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <HeroSection />
        <IntelligenceSection />
        <PersistenceSection />
        <ClientsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
