import { 
  Bug, 
  ShieldCheck, 
  Eye, 
  FileCode, 
  Globe, 
  Users 
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const expertiseItems = [
  {
    icon: Bug,
    title: 'Keylogger & Cryptominer Detection',
    description: 'First-of-its-kind software that detects keyloggers and cryptominers hidden from traditional antivirus and expert manual inspection.',
  },
  {
    icon: ShieldCheck,
    title: 'Botnet Detection',
    description: 'Proprietary algorithm-based software that identifies computers infected with zombie-like viruses communicating with botnets.',
  },
  {
    icon: Eye,
    title: 'Criminal Network Infiltration',
    description: 'Experience in tracking and infiltrating cyber criminal gangs has led to the destruction of many fraudulent plots.',
  },
  {
    icon: FileCode,
    title: 'Proof of Concept Development',
    description: 'Building prototypes showcasing potential cyber criminal abuse for companies like Microsoft and Malwarebytes.',
  },
  {
    icon: Globe,
    title: 'Dark Web Monitoring',
    description: 'Personalized dark web reports helping individuals and businesses learn about potential threats before they materialize.',
  },
  {
    icon: Users,
    title: 'Multilingual Team',
    description: 'Aggressively monitoring online criminal networks across languages for the newest threats and taking early action.',
  },
];

export const ExpertiseSection = () => {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-card/50" />
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Our <span className="text-primary">Expertise</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            AI PC Protect features a team of talented cyber security experts with extensive experience 
            in both technical cybersecurity and the social engineering techniques used by criminals.
          </p>
        </div>

        {/* Expertise Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseItems.map((item, index) => {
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
                HTTP Command & Control Research
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                AI PC Protect was the first to develop a complete software demo showing how HTTP-based 
                command and control systems evade firewalls. This method potentially played a role in 
                the Carbanak attack resulting in over $1 billion in losses for banks worldwide, 
                as well as the Zeus virus.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Security Monitoring Interface"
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

export default ExpertiseSection;
