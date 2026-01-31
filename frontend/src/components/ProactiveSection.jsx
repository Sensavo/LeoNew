import { Check } from 'lucide-react';

const proactivePoints = [
  'A multilingual team that actively monitors the activity of criminal gangs online',
  'Capability to deploy either technical solutions or educational solutions as quickly as possible',
  'Proven track record of delivering unique solutions time and again',
  'Understanding of the consequences businesses suffer if we do not stay on top of threats',
  'Video production with proof of concept demos and tutorials',
  'Consumer protection tips on the latest methods hackers use to steal cryptocurrencies',
];

export const ProactiveSection = () => {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-border">
              <img
                src="https://images.unsplash.com/photo-1614064643392-8dd713152ae9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwzfHxkaWdpdGFsJTIwc2VjdXJpdHl8ZW58MHx8fHwxNzY5ODYyNzA3fDA&ixlib=rb-4.1.0&q=85&w=800"
                alt="Digital Security"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-background/60 via-transparent to-transparent" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-card border border-border rounded-xl p-4 shadow-2xl hidden sm:block">
              <div className="text-3xl font-bold text-primary">$1B+</div>
              <div className="text-sm text-muted-foreground">Attacks prevented</div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Staying Many Steps{' '}
              <span className="text-primary">Ahead</span> of Threats
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Being proactive when it comes to cyber security requires a dedicated team that 
              can analyze, respond, and deploy solutions rapidly. AI PC Protect has proven 
              itself to deliver unique solutions time and again.
            </p>

            <ul className="space-y-4">
              {proactivePoints.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-muted-foreground leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProactiveSection;
