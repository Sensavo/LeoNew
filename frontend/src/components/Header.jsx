import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Cyber Intelligence', href: 'https://aipcmy.com/' },
    { name: 'Security Software', href: 'https://aipcmy.com/' },
    { name: 'Privacy Policy', href: 'https://aipcmy.com/' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="https://aipcmy.com/" className="flex items-center gap-3 group">
            <img 
              src="https://aipcmy.com/images/logo-2.svg" 
              alt="AI PC Protect Logo" 
              className="h-8 w-auto"
            />
            <span className="text-lg font-bold tracking-wide text-foreground">
              AI PC PROTECT
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button 
              variant="outline" 
              className="border-foreground/20 text-foreground hover:bg-foreground hover:text-background px-6 rounded-full"
              asChild
            >
              <a href="https://aipcmy.com/#contact">Contact Us</a>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <nav className="flex flex-col px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors text-base font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <Button 
              variant="outline" 
              className="border-foreground/20 text-foreground hover:bg-foreground hover:text-background w-full mt-4 rounded-full"
              asChild
            >
              <a href="https://aipcmy.com/#contact">Contact Us</a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
