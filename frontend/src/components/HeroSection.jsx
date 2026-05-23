import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/button';

const HERO_SLIDES = [
  {
    image: 'https://customer-assets.emergentagent.com/job_unified-sectors-hub/artifacts/pnuct6dh_WhatsApp%20Image%202026-05-22%20at%2023.46.54.jpeg',
    sector: 'AI Data Centre',
  },
  {
    image: 'https://customer-assets.emergentagent.com/job_unified-sectors-hub/artifacts/evd3ejn8_ChatGPT%20Image%20May%2023%2C%202026%2C%2001_33_07%20PM.png',
    sector: 'Green Energy',
  },
  {
    image: 'https://customer-assets.emergentagent.com/job_unified-sectors-hub/artifacts/uffz2t6g_Gemini_Generated_Image_ws9c7mws9c7mws9c.png',
    sector: 'Surveillance System',
  },
  {
    image: 'https://customer-assets.emergentagent.com/job_unified-sectors-hub/artifacts/hvtj9xx8_Gemini_Generated_Image_8s1um68s1um68s1u.png',
    sector: 'AI Data Centre',
  },
  {
    image: 'https://customer-assets.emergentagent.com/job_unified-sectors-hub/artifacts/lhuym3nb_ChatGPT%20Image%20May%2023%2C%202026%2C%2012_56_53%20AM.png',
    sector: 'Green Energy',
  },
  {
    image: 'https://customer-assets.emergentagent.com/job_unified-sectors-hub/artifacts/vhiu62hg_WhatsApp%20Image%202026-05-23%20at%2012.50.42.jpeg',
    sector: 'Hypercube Data Centre',
  },
  {
    image: 'https://customer-assets.emergentagent.com/job_unified-sectors-hub/artifacts/brmslvzt_WhatsApp%20Image%202026-05-23%20at%2013.35.56.jpeg',
    sector: 'Tactical Defence',
  },
];

const SLIDE_INTERVAL = 6500; // 6.5 seconds — gives enough time for image fade + typing + reading
const TYPING_SPEED = 60; // ms per character

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [typedText, setTypedText] = useState('');
  const typingTimerRef = useRef(null);
  const rotationTimerRef = useRef(null);

  // Helper to (re)start the auto-rotation interval
  const startAutoRotation = () => {
    if (rotationTimerRef.current) clearInterval(rotationTimerRef.current);
    rotationTimerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL);
  };

  // Auto-rotate slides
  useEffect(() => {
    startAutoRotation();
    return () => {
      if (rotationTimerRef.current) clearInterval(rotationTimerRef.current);
    };
  }, []);

  const handleManualSlideChange = (index) => {
    setCurrentSlide(index);
    startAutoRotation(); // reset the 5s timer so the user sees the full slide
  };

  // Typing effect — restarts every time currentSlide changes
  useEffect(() => {
    const fullText = HERO_SLIDES[currentSlide].sector;
    setTypedText('');
    let index = 0;

    const typeNext = () => {
      index += 1;
      setTypedText(fullText.slice(0, index));
      if (index < fullText.length) {
        typingTimerRef.current = setTimeout(typeNext, TYPING_SPEED);
      }
    };

    // Wait until the image fade is mostly done before typing starts (image fade = 700ms)
    typingTimerRef.current = setTimeout(typeNext, 500);

    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, [currentSlide]);

  const scrollToNext = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Image Slider with Ken-Burns zoom effect */}
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
            currentSlide === index ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
          }`}
        >
          <div
            className={`absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat ${
              currentSlide === index ? 'animate-kenburns' : ''
            }`}
            style={{ backgroundImage: `url("${slide.image}")` }}
          />
        </div>
      ))}

      {/* Lighter overlay for better image visibility, with bottom-heavy gradient for text */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/40 via-[#0a1628]/20 to-[#0a1628]/80 z-[2]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/30 via-transparent to-[#0a1628]/30 z-[2]" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32 sm:pt-40">
        <div className="animate-fadeInUp">
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight"
            style={{ textShadow: '0 4px 24px rgba(0, 0, 0, 0.85), 0 2px 8px rgba(0, 0, 0, 0.95)' }}
            data-testid="hero-title"
          >
            World One{' '}
            <span
              className="text-amber-300 inline-block"
              style={{
                textShadow:
                  '0 0 28px rgba(252, 211, 77, 0.65), 0 4px 24px rgba(0, 0, 0, 0.9), 0 2px 8px rgba(0, 0, 0, 0.95)',
              }}
            >
              {typedText}
              <span className="inline-block w-[3px] h-[0.9em] bg-amber-300 align-middle ml-1 animate-cursor-blink" />
            </span>
          </h1>
          <p
            className="text-lg sm:text-xl text-white mb-6 max-w-3xl mx-auto leading-relaxed font-medium"
            style={{ textShadow: '0 2px 12px rgba(0, 0, 0, 0.9)' }}
          >
            Pioneering the Future of Technology and Innovation
          </p>
          <p
            className="text-base text-slate-100 mb-10 max-w-2xl mx-auto"
            style={{ textShadow: '0 2px 8px rgba(0, 0, 0, 0.9)' }}
          >
            Delivering cutting-edge solutions across five critical sectors that shape the future of infrastructure, security, and sustainability
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={() => document.getElementById('sectors')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-6 text-lg transition-all duration-300 shadow-lg shadow-cyan-600/50 hover:shadow-cyan-600/70"
              data-testid="hero-explore-sectors-btn"
            >
              Explore Our Sectors
            </Button>
            <Button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              variant="outline"
              className="border-cyan-300 text-white hover:bg-cyan-600/30 hover:text-white bg-[#0a1628]/50 backdrop-blur-md px-8 py-6 text-lg transition-all duration-300"
              data-testid="hero-contact-btn"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => handleManualSlideChange(index)}
            className={`h-2 rounded-full transition-all duration-500 ${
              currentSlide === index
                ? 'w-12 bg-amber-300 shadow-lg shadow-amber-300/50'
                : 'w-2 bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
            data-testid={`hero-slide-indicator-${index}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-cyan-400 animate-pulse-slow cursor-pointer hover:text-cyan-300 transition-colors duration-300 z-10"
        aria-label="Scroll down"
        data-testid="hero-scroll-down-btn"
      >
        <ChevronDown size={40} />
      </button>
    </section>
  );
};

export default HeroSection;
