import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from './ui/button';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', section: 'home' },
    { label: 'About', section: 'about' },
    { label: 'Sectors', section: 'sectors' },
    { label: 'Brochures', section: 'brochures' },
    { label: 'Contact', section: 'contact' },
  ];

  const goToSection = (section) => {
    setIsMobileMenuOpen(false);
    if (isHomePage) {
      // Already on home — just scroll
      if (section === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // On a sector page — navigate to home with the target section in state
      navigate('/', { state: { scrollTo: section } });
    }
  };

  const goHome = () => {
    setIsMobileMenuOpen(false);
    if (isHomePage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a1628]/95 backdrop-blur-md shadow-lg border-b border-slate-700/50'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={goHome}
              className="flex items-center space-x-3 group cursor-pointer"
              data-testid="header-logo-btn"
              aria-label="Go to home page"
            >
              <img
                src="https://customer-assets.emergentagent.com/job_unified-sectors-hub/artifacts/qzcsszw7_no%20bg%20logo%20wo.png"
                alt="World One Enterprise Logo"
                className="w-12 h-12 object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="text-xl font-bold text-white hidden sm:block group-hover:text-cyan-300 transition-colors duration-200">
                World One Enterprise
              </span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => goToSection(item.section)}
                className="text-slate-300 hover:text-cyan-400 transition-colors duration-200 text-sm font-medium bg-transparent border-none cursor-pointer"
                data-testid={`header-nav-${item.section}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button
              onClick={() => goToSection('contact')}
              className="bg-cyan-600 hover:bg-cyan-700 text-white transition-colors duration-200"
              data-testid="header-get-in-touch-btn"
            >
              Get in Touch
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            data-testid="header-mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-slate-700/50 mt-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => goToSection(item.section)}
                className="block w-full text-left text-slate-300 hover:text-cyan-400 transition-colors duration-200 py-2 bg-transparent border-none cursor-pointer"
                data-testid={`header-mobile-nav-${item.section}`}
              >
                {item.label}
              </button>
            ))}
            <Button
              onClick={() => goToSection('contact')}
              className="w-full bg-cyan-600 hover:bg-cyan-700 text-white transition-colors duration-200"
              data-testid="header-mobile-get-in-touch-btn"
            >
              Get in Touch
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
