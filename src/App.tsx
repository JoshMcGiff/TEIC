import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  getBasePublications,
  getBaseMeetings,
} from './data/contentStore';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { OngoingProjects } from './components/OngoingProjects';
import { Publications } from './components/Publications';
import { Meetings } from './components/Meetings';
import { CalendarView } from './components/CalendarView';
import { Team } from './components/Team';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';

export default function App() {
  // Theme state
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('teic_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Apply dark mode class to html element
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('teic_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('teic_theme', 'light');
    }
  }, [isDark]);

  // Configure dynamic canonical URL and og:url metadata for SEO
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    let ogUrlMeta = document.querySelector('meta[property="og:url"]') as HTMLMetaElement | null;
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', canonicalUrl);
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  // Publications state (loaded cleanly from repository markdown files)
  const publications = useMemo(() => {
    try {
      return getBasePublications();
    } catch (err) {
      console.error('Failed to load publications:', err);
      return [];
    }
  }, []);

  // Meetings state (loaded cleanly from repository markdown files)
  const meetings = useMemo(() => {
    try {
      return getBaseMeetings();
    } catch (err) {
      console.error('Failed to load meetings:', err);
      return [];
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#1C3728] text-[#E7E3D3] flex flex-col font-sans selection:bg-[#E7E3D3] selection:text-[#162B1F]">
      {/* Top Navbar adhering to Top Bar Contract */}
      <Navbar
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      {/* Main One-Page Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Ongoing Projects & Subscribe Section */}
        <OngoingProjects />

        {/* Publications Section */}
        <Publications
          publications={publications}
        />

        {/* Meetings Section (Single upcoming meeting with agenda & notes) */}
        <Meetings
          meetings={meetings}
        />

        {/* Interactive Calendar Section */}
        <CalendarView meetings={meetings} />

        {/* Team / People Involved Section */}
        <Team />

        {/* Contact & Join Form Section */}
        <ContactForm />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
