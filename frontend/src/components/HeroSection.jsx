import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const HeroSection = () => {
  return (
    <section id="about" className="relative min-h-screen pt-20 sm:pt-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute inset-0 gradient-radial" />
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      {/* Decorative Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="text-left animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <img 
                src="https://aipcmy.com/images/logo-2.svg" 
                alt="AI PC Protect" 
                className="w-4 h-4"
              />
              <span className="text-sm font-medium text-primary">About Our Team</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              A Dedicated Team of{' '}
              <span className="text-primary glow-text">Cyber-Security</span>{' '}
              Experts
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl">
              Consistently delivering timely solutions to protect individuals and businesses worldwide. 
              From advanced threat detection to proactive monitoring, we stay ahead of cyber criminals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base font-medium glow-effect rounded-full"
                asChild
              >
                <a href="https://aipcmy.com/downloads/AIPCInstaller_1.0.0.5.exe">
                  Download Now
                  <ChevronRight className="w-5 h-5 ml-2" />
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-foreground/20 text-foreground hover:bg-foreground hover:text-background px-8 py-6 text-base font-medium rounded-full"
                asChild
              >
                <a href="https://aipcmy.com/#contact">Contact Us</a>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border">
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-primary">10+</div>
                <div className="text-sm text-muted-foreground mt-1">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground mt-1">Major Clients</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground mt-1">AI Protection</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-fade-in animate-delay-200">
            <div className="relative rounded-2xl overflow-hidden border border-border glow-effect">
              <img
                src="https://images.unsplash.com/photo-1589128560347-f116af148d62?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHwyfHxjeWJlcnNlY3VyaXR5JTIwdGVhbXxlbnwwfHx8fDE3Njk4NjI2OTN8MA&ixlib=rb-4.1.0&q=85&w=800"
                alt="Cybersecurity Professional"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-card/90 backdrop-blur-sm rounded-xl p-4 border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <img 
                      src="https://aipcmy.com/images/logo-2.svg" 
                      alt="AI PC Protect" 
                      className="w-5 h-5"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">Enterprise Grade Security</div>
                    <div className="text-xs text-muted-foreground">Trusted by Fortune 500 companies</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-primary/20 rounded-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-primary/10 rounded-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
