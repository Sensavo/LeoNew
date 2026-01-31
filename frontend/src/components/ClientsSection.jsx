const clients = [
  { 
    name: 'Microsoft', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg'
  },
  { 
    name: 'Malwarebytes', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Malwarebytes_Logo_%282016%29.svg'
  },
  { 
    name: 'Wells Fargo', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Wells_Fargo_Logo_%282020%29.svg'
  },
  { 
    name: 'Spotify', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg'
  },
  { 
    name: 'AirBNB', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg'
  },
  { 
    name: 'Zoom', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/1/11/Zoom_Logo_2022.svg'
  },
  { 
    name: 'US Postal Service', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/USPS_logo.svg'
  },
  { 
    name: 'Saks Fifth Ave', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Saks_Fifth_Avenue_Logo_Vertical_2007.svg'
  },
];

export const ClientsSection = () => {
  return (
    <section className="relative py-20 sm:py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-card/30" />
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1644088379091-d574269d422f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTN8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwYWJzdHJhY3R8ZW58MHx8fHwxNzY5ODYyNzEzfDA&ixlib=rb-4.1.0&q=85&w=1920")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Trusted by <span className="text-primary">Industry Leaders</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Some of the companies we provided with actionable intelligence and complete 
            proof of concept software based on analyzing criminal hacker code and discussions.
          </p>
        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-background/80 backdrop-blur-sm border border-border rounded-xl p-6 flex flex-col items-center justify-center hover-lift group min-h-[140px]"
            >
              {client.logo ? (
                <div className="w-full h-12 flex items-center justify-center mb-3">
                  <img 
                    src={client.logo} 
                    alt={client.name}
                    className="max-h-10 max-w-[120px] object-contain brightness-0 invert opacity-60 group-hover:opacity-100 transition-opacity"
                  />
                </div>
              ) : (
                <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center mb-3 group-hover:bg-primary/10 transition-colors">
                  <span className="text-sm font-bold text-muted-foreground group-hover:text-primary transition-colors">
                    S5A
                  </span>
                </div>
              )}
              <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center">
                {client.name}
              </span>
            </div>
          ))}
        </div>

        {/* Additional Note */}
        <p className="text-center text-muted-foreground mt-8 text-sm">
          And many more Fortune 500 companies, government organizations, and financial institutions.
        </p>
      </div>
    </section>
  );
};

export default ClientsSection;
