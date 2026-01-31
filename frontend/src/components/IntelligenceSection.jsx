import { 
  Globe, 
  Users, 
  Languages, 
  Search,
  ShieldAlert,
  Radar
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const intelligenceItems = [
  {
    icon: Globe,
    title: 'Clearnet & Darknet Monitoring',
    description: 'Continuous surveillance of websites and hidden services where cyber criminals congregate and conduct their planning and business.',
  },
  {
    icon: Users,
    title: 'Criminal Network Access',
    description: 'Many sites require membership and specific user credibility. Our team has built trust in various criminal communities to gain access.',
  },
  {
    icon: Languages,
    title: 'Multilingual Intelligence',
    description: 'Conversations on these sites are in various languages, but their common goal of conducting fraud unites them all. We cover all major languages.',
  },
  {
    icon: Search,
    title: 'Proactive Detection',
    description: 'The only way to detect plots in their conception stage is to monitor these networks and conduct both proactive and reactive operations.',
  },
  {
    icon: ShieldAlert,
    title: 'Actionable Alerts',
    description: 'We do not simply alert you and say "someone mentioned your company" - we get to work and gather as many details as possible.',
  },
  {
    icon: Radar,
    title: 'Human Intelligence',
    description: 'This cannot be done using automated bots and machine learning - it requires real human interaction by skilled cyber security experts.',
  },
];

export const IntelligenceSection = () => {
  return (
    <section id="intelligence" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-card/50" />
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            How We Gather <span className="text-primary">Intelligence</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We conduct aggressive, reactive and proactive cyber intelligence operations that yield actionable tips before the damage is done.
          </p>
        </div>

        {/* Intelligence Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {intelligenceItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <Card 
                key={index} 
                className="bg-background border-border hover-lift group"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 p-8 rounded-2xl bg-background border border-border">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Beyond Automated Scanning
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our approach goes far beyond automated tools. We build trust within criminal communities, engage in conversations, and gather intelligence that no bot or AI could ever access.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When we identify a threat, we don't just alert you - we investigate thoroughly, gathering identifying information about attackers when possible.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80"
                alt="Dark Web Monitoring"
                className="rounded-xl border border-border w-full h-auto object-cover aspect-video"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-transparent rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntelligenceSection;
