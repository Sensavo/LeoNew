const clients = [
  { 
    name: 'Microsoft', 
    logo: 'https://cdn.simpleicons.org/microsoft/white'
  },
  { 
    name: 'Malwarebytes', 
    logo: 'https://cdn.simpleicons.org/malwarebytes/white'
  },
  { 
    name: 'Wells Fargo', 
    // Wells Fargo doesn't have simple icon, use text-based fallback
    textLogo: 'WELLS FARGO',
    logoStyle: 'text'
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
    name: 'US Postal Inspection Service', 
    // USPS logo
    textLogo: 'USPS',
    logoStyle: 'badge'
  },
  { 
    name: 'Saks Fifth Avenue', 
    textLogo: 'SAKS',
    logoStyle: 'text'
  },
  { 
    name: "Macy's", 
    // Macy's star logo
    logo: 'https://cdn.simpleicons.org/macys/white'
  },
  { 
    name: 'Winning Poker Network', 
    textLogo: 'WPN',
    logoStyle: 'badge'
  },
  { 
    name: 'CXracing', 
    textLogo: 'CXR',
    logoStyle: 'badge'
  },
  { 
    name: 'Tris', 
    textLogo: 'TRIS',
    logoStyle: 'badge'
  },
];

export const ClientsSection = () => {
  const renderLogo = (client) => {
    if (client.logo) {
      return (
        <div className="w-full h-12 flex items-center justify-center mb-3">
          <img 
            src={client.logo} 
            alt={client.name}
            className="max-h-10 max-w-[100px] object-contain opacity-80 group-hover:opacity-100 transition-opacity"
          />
        </div>
      );
    } else if (client.logoStyle === 'text') {
      return (
        <div className="w-full h-12 flex items-center justify-center mb-3">
          <span className="text-lg font-bold tracking-wider text-white/70 group-hover:text-white transition-colors">
            {client.textLogo}
          </span>
        </div>
      );
    } else {
      return (
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-3 group-hover:bg-primary/30 transition-colors">
          <span className="text-sm font-bold text-primary">{client.textLogo}</span>
        </div>
      );
    }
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

        {/* Clients Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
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
