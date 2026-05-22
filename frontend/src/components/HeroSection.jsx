import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/button';

const HeroSection = () => {
  const scrollToNext = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url("https://customer-assets.emergentagent.com/job_unified-sectors-hub/artifacts/hvtj9xx8_Gemini_Generated_Image_8s1um68s1um68s1u.png")',
        }}
      />

      {/* Dark Gradient Overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/80 via-[#0a1628]/60 to-[#0a1628]/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/70 via-transparent to-[#0a1628]/70" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fadeInUp">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-2xl">
            World One{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500">
              Enterprise
            </span>
          </h1>
          <p className="text-xl sm:text-2xl text-slate-200 mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
            Pioneering the Future of Technology and Innovation
          </p>
          <p className="text-lg text-slate-300 mb-12 max-w-2xl mx-auto drop-shadow-lg">
            Delivering cutting-edge solutions across five critical sectors that shape the future of infrastructure, security, and sustainability
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={() =>
                document.getElementById('sectors')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-6 text-lg transition-all duration-300 shadow-lg shadow-cyan-600/50 hover:shadow-cyan-600/70"
            >
              Explore Our Sectors
            </Button>
            <Button
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
              variant="outline"
              className="border-cyan-400 text-cyan-300 hover:bg-cyan-600/20 hover:text-white bg-[#0a1628]/40 backdrop-blur-sm px-8 py-6 text-lg transition-all duration-300"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-cyan-400 animate-pulse-slow cursor-pointer hover:text-cyan-300 transition-colors duration-300 z-10"
        aria-label="Scroll down"
      >
        <ChevronDown size={40} />
      </button>
    </section>
  );
};

export default HeroSection;
