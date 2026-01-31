export const Footer = () => {
  const footerLinks = [
    { name: 'About', href: '#about' },
    { name: 'Cyber Intelligence', href: 'https://aipcmy.com/' },
    { name: 'Security Software', href: 'https://aipcmy.com/' },
    { name: 'Privacy Policy', href: 'https://aipcmy.com/' },
  ];

  return (
    <footer className="relative bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="https://aipcmy.com/" className="flex items-center gap-3">
            <img 
              src="https://aipcmy.com/images/logo-2.svg" 
              alt="AI PC Protect Logo" 
              className="h-8 w-auto"
            />
          </a>

          {/* Navigation Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Contact Button */}
          <a 
            href="https://aipcmy.com/#contact"
            className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-foreground border border-foreground/20 rounded-full hover:bg-foreground hover:text-background transition-colors"
          >
            Contact Us
          </a>
        </div>

        {/* Designer Credit */}
        <div className="mt-8 pt-6 border-t border-border/50 text-center">
          <span className="text-xs text-muted-foreground/60">
            designed by{' '}
            <a 
              href="https://www.happydesign.pro/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              happydesign
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
