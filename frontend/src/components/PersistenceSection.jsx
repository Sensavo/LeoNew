import { Check, AlertCircle } from 'lucide-react';

const keyPoints = [
  'We gather intelligence with the goal of detecting threats in their planning stages',
  'We identify attackers and gather as much detail as possible including identifying information',
  'Real human interaction by skilled cyber security experts who have built trust in communities',
  'Proactive and reactive operations across clearnet and darknet',
  'For obvious reasons we cannot disclose all our techniques, but the results speak for themselves',
];

export const PersistenceSection = () => {
  return (
    <section id="approach" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-border">
              <img
                src="https://images.pexels.com/photos/5473955/pexels-photo-5473955.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Cyber Security Operations"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-background/60 via-transparent to-transparent" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-card border border-border rounded-xl p-4 shadow-2xl hidden sm:block">
              <div className="flex items-center gap-2 text-primary">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm font-semibold">100% Human Intel</span>
              </div>
              <div className="text-xs text-muted-foreground mt-1">No bots, no automated scanning</div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Are You As <span className="text-primary">Persistent</span> As Those Targeting You?
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Hackers and social engineers are very persistent with their actions. When you read about a company that had its server compromised, you rarely read how long it took for the attackers to achieve their goals.
            </p>
            
            <p className="text-base text-muted-foreground leading-relaxed mb-8">
              Often it takes many attempts and techniques over a long period of time. As the old saying goes: <span className="text-foreground font-medium">"You have to be right 100% of the time, they only have to be right once."</span>
            </p>

            <ul className="space-y-4">
              {keyPoints.map((point, index) => (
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

export default PersistenceSection;
