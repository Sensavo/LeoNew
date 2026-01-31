const clients = [
  { 
    name: 'Microsoft', 
    // Microsoft 4-square logo as SVG inline
    svgLogo: (
      <svg viewBox="0 0 23 23" className="w-10 h-10">
        <rect x="0" y="0" width="11" height="11" fill="#f25022"/>
        <rect x="12" y="0" width="11" height="11" fill="#7fba00"/>
        <rect x="0" y="12" width="11" height="11" fill="#00a4ef"/>
        <rect x="12" y="12" width="11" height="11" fill="#ffb900"/>
      </svg>
    )
  },
  { 
    name: 'Malwarebytes', 
    logo: 'https://cdn.simpleicons.org/malwarebytes/white'
  },
  { 
    name: 'Wells Fargo', 
    textLogo: 'WELLS FARGO',
    logoStyle: 'text'
  },
  { 
    name: 'Spotify', 
    logo: 'https://cdn.simpleicons.org/spotify/1DB954'
  },
  { 
    name: 'AirBNB', 
    logo: 'https://cdn.simpleicons.org/airbnb/FF5A5F'
  },
  { 
    name: 'Zoom', 
    logo: 'https://cdn.simpleicons.org/zoom/2D8CFF'
  },
  { 
    name: 'US Postal Inspection Service', 
    textLogo: 'USPS',
    logoStyle: 'badge',
    badgeColor: 'bg-blue-600'
  },
  { 
    name: 'Saks Fifth Avenue', 
    textLogo: 'SAKS',
    logoStyle: 'text'
  },
  { 
    name: "Macy's", 
    // Red star for Macy's
    svgLogo: (
      <svg viewBox="0 0 24 24" className="w-10 h-10" fill="#E21A2C">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    )
  },
  { 
    name: 'Winning Poker Network', 
    textLogo: 'WPN',
    logoStyle: 'badge',
    badgeColor: 'bg-green-600'
  },
  { 
    name: 'CXracing', 
    textLogo: 'CXR',
    logoStyle: 'badge',
    badgeColor: 'bg-orange-600'
  },
  { 
    name: 'Tris', 
    textLogo: 'TRIS',
    logoStyle: 'badge',
    badgeColor: 'bg-purple-600'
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
            className="max-h-10 max-w-[100px] object-contain"
          />
        </div>
      );
    } else if (client.logoStyle === 'text') {
      return (
        <div className="w-full h-14 flex items-center justify-center mb-2">
          <span className="text-base font-bold tracking-widest text-white/80 group-hover:text-white transition-colors">
            {client.textLogo}
          </span>
        </div>
      );
    } else {
      return (
        <div className={`w-12 h-12 rounded-xl ${client.badgeColor || 'bg-primary/30'} flex items-center justify-center mb-2 group-hover:scale-105 transition-transform`}>
          <span className="text-sm font-bold text-white">{client.textLogo}</span>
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
              className="bg-background/80 backdrop-blur-sm border border-border rounded-xl p-5 flex flex-col items-center justify-center hover-lift group min-h-[130px]"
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
