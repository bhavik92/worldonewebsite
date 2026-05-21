import React from 'react';
import { Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { contactInfo } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Sectors', href: '#sectors' },
    { label: 'Brochures', href: '#brochures' },
    { label: 'Contact', href: '#contact' }
  ];

  const sectors = [
    { label: 'AI Data Centre', href: '#sectors' },
    { label: 'Surveillance System', href: '#sectors' },
    { label: 'Tactical Defence', href: '#sectors' },
    { label: 'Hypercube Data Centre', href: '#sectors' },
    { label: 'Green Energy', href: '#sectors' }
  ];

  return (
    <footer className="bg-[#0a1628] border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src="https://customer-assets.emergentagent.com/job_unified-sectors-hub/artifacts/qzcsszw7_no%20bg%20logo%20wo.png" 
                alt="World One Enterprise Logo" 
                className="w-12 h-12 object-contain"
              />
              <span className="text-xl font-bold text-white">
                World One
              </span>
            </div>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              Pioneering the future of technology and innovation across five critical sectors.
            </p>
            <div className="flex space-x-4">
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-cyan-600/20 hover:text-cyan-400 text-slate-400 transition-all duration-300"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={contactInfo.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-cyan-600/20 hover:text-cyan-400 text-slate-400 transition-all duration-300"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sectors */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Our Sectors</h3>
            <ul className="space-y-3">
              {sectors.map((sector) => (
                <li key={sector.label}>
                  <a
                    href={sector.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors duration-200 text-sm"
                  >
                    {sector.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Mail className="text-cyan-400 flex-shrink-0 mt-1" size={16} />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-slate-400 hover:text-cyan-400 transition-colors duration-200 text-sm"
                >
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="text-cyan-400 flex-shrink-0 mt-1" size={16} />
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="text-slate-400 hover:text-cyan-400 transition-colors duration-200 text-sm"
                >
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="text-cyan-400 flex-shrink-0 mt-1" size={16} />
                <span className="text-slate-400 text-sm">
                  {contactInfo.address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-400 text-sm text-center md:text-left">
              © {currentYear} World One Enterprise. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors duration-200 text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors duration-200 text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors duration-200 text-sm">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;