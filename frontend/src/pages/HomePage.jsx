import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import SectorsSection from '../components/SectorsSection';
import BrochuresSection from '../components/BrochuresSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import { Toaster } from '../components/ui/sonner';

const HomePage = () => {
  const location = useLocation();

  useEffect(() => {
    // Scroll to the requested section if we arrived from a sector page
    const target = location.state?.scrollTo;
    if (target) {
      // Small delay so the DOM is painted before scrolling
      setTimeout(() => {
        if (target === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location.state]);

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