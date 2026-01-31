import { Button } from '@/components/ui/button';
import { ArrowRight, Mail } from 'lucide-react';

export const CTASection = () => {
  return (
    <section id="contact" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute inset-0 gradient-radial" />
      
      {/* Decorative Circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-primary/10 rounded-full opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-primary/20 rounded-full opacity-50" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 border border-primary/30 mb-8 animate-pulse-glow">
          <img 
            src="https://aipcmy.com/images/logo-2.svg" 
            alt="AI PC Protect" 
            className="w-10 h-10"
          />
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
          Contact Us For More <span className="text-primary">Information</span>
        </h2>

        <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto">
          We help businesses of all sizes learn about cyber threats well before they materialize. 
          Contact us to learn how you too can benefit from our unique approach.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            variant="outline"
            className="border-foreground/20 text-foreground hover:bg-foreground hover:text-background px-8 py-6 text-base font-medium rounded-full"
            asChild
          >
            <a href="https://aipcmy.com/#contact">
              <Mail className="w-5 h-5 mr-2" />
              Contact Us Now
            </a>
          </Button>
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base font-medium glow-effect rounded-full"
            asChild
          >
            <a href="https://aipcmy.com/downloads/AIPCInstaller_1.0.0.5.exe">
              Download AI PC Protect
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span>24/7 AI Protection</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span>Enterprise Security</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span>Dark Web Monitoring</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
