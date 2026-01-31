// Всі логотипи білі/монохромні - тільки справжні компанії зі справжніми логотипами
const clients = [
  { 
    name: 'Microsoft', 
    // Microsoft SVG logo - білий
    svgLogo: (
      <svg viewBox="0 0 23 23" className="w-8 h-8 opacity-70 group-hover:opacity-100 transition-opacity">
        <rect x="0" y="0" width="11" height="11" fill="white"/>
        <rect x="12" y="0" width="11" height="11" fill="white"/>
        <rect x="0" y="12" width="11" height="11" fill="white"/>
        <rect x="12" y="12" width="11" height="11" fill="white"/>
      </svg>
    )
  },
  { 
    name: 'Malwarebytes', 
    logo: 'https://cdn.simpleicons.org/malwarebytes/white'
  },
  { 
    name: 'Wells Fargo', 
    logo: 'https://cdn.simpleicons.org/wellsfargo/white'
  },
  { 
    name: 'Spotify', 
    logo: 'https://cdn.simpleicons.org/spotify/white'
  },
  { 
    name: 'AirBNB', 
    logo: 'https://cdn.simpleicons.org/airbnb/white'
  },
  { 
    name: 'Zoom', 
    logo: 'https://cdn.simpleicons.org/zoom/white'
  },
  { 
    name: 'US Postal Service', 
    logo: 'https://cdn.simpleicons.org/usps/white'
  },
  { 
    name: "Macy's", 
    logo: 'https://cdn.simpleicons.org/macys/white'
  },
];

export const ClientsSection = () => {
  const renderLogo = (client) => {
    if (client.svgLogo) {
      return (
        <div className="w-full h-14 flex items-center justify-center mb-2">
          {client.svgLogo}
        </div>
      );
    } else if (client.logo) {
      return (
        <div className="w-full h-14 flex items-center justify-center mb-2">
          <img 
            src={client.logo} 
            alt={client.name}
            className="max-h-10 max-w-[100px] object-contain opacity-70 group-hover:opacity-100 transition-opacity"
          />
        </div>
      );
    }
    return null;
  };

  return (
    <section id="clients" className="relative py-20 sm:py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-card/30" />
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1920&q=80")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Companies We've <span className="text-primary">Protected</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Some of the companies we provided with actionable intelligence and/or complete proof of concept security software.
          </p>
        </div>

        {/* Clients Grid - 4 columns on large screens */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-background/80 backdrop-blur-sm border border-border rounded-xl p-6 flex flex-col items-center justify-center hover-lift group min-h-[130px]"
            >
              {renderLogo(client)}
              <span className="text-xs sm:text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center">
                {client.name}
              </span>
            </div>
          ))}
        </div>

        {/* Additional Note */}
        <p className="text-center text-muted-foreground mt-8 text-sm">
          And many more companies, government organizations, and financial institutions.
        </p>
      </div>
    </section>
  );
};

export default ClientsSection;
