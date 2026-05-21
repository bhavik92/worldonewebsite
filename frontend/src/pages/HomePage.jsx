import React, { useEffect } from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import SectorsSection from '../components/SectorsSection';
import BrochuresSection from '../components/BrochuresSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import { Toaster } from '../components/ui/sonner';

const HomePage = () => {
  useEffect(() => {
    // Intersection Observer for fade-in animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.section-fade-in');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0a1628]">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <SectorsSection />
        <BrochuresSection />
        <ContactSection />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
};

export default HomePage;