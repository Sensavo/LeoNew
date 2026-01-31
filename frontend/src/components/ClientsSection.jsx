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
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Wells_Fargo_Bank.svg/200px-Wells_Fargo_Bank.svg.png'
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
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/USPS_Eagle_Symbol.svg/200px-USPS_Eagle_Symbol.svg.png'
  },
  { 
    name: 'Saks Fifth Ave', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Saks_Fifth_Avenue_Logo.svg/200px-Saks_Fifth_Avenue_Logo.svg.png'
  },
  { 
    name: "Macy's", 
    logo: 'https://cdn.simpleicons.org/macys/white'
  },
  { 
    name: 'Winning Poker Network', 
    initials: 'WPN'
  },
  { 
    name: 'CXracing', 
    initials: 'CX'
  },
  { 
    name: 'Tris', 
    initials: 'TR'
  },
];

export const ClientsSection = () => {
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
              className="bg-background/80 backdrop-blur-sm border border-border rounded-xl p-6 flex flex-col items-center justify-center hover-lift group min-h-[120px]"
            >
              {client.logo ? (
                <div className="w-full h-12 flex items-center justify-center mb-3">
                  <img 
                    src={client.logo} 
                    alt={client.name}
                    className="max-h-10 max-w-[100px] object-contain opacity-70 group-hover:opacity-100 transition-opacity filter brightness-0 invert"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div 
                    className="w-10 h-10 rounded-lg bg-primary/20 items-center justify-center group-hover:bg-primary/30 transition-colors hidden"
                  >
                    <span className="text-xs font-bold text-primary">{client.name.substring(0, 2).toUpperCase()}</span>
                  </div>
                </div>
              ) : (
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-3 group-hover:bg-primary/30 transition-colors">
                  <span className="text-xs font-bold text-primary">{client.initials}</span>
                </div>
              )}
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
