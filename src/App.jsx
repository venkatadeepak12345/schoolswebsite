import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SchoolStats from './components/SchoolStats';
import AboutSchool from './components/AboutSchool';
import Facilities from './components/Facilities';
import AcademicPrograms from './components/AcademicPrograms';
import Gallery from './components/Gallery';
import Achievements from './components/Achievements';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdmissionModal from './components/AdmissionModal';
import LoginModal from './components/LoginModal';

const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem('apms-chundi-theme');
  if (stored === 'dark' || stored === 'light') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export default function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('apms-chundi-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#040d21] text-slate-800 dark:text-slate-100 transition-colors duration-300">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenEnquiry={() => setEnquiryOpen(true)}
        onOpenLogin={() => setLoginOpen(true)}
      />

      <main className="flex-1">
        <Hero
          onOpenEnquiry={() => setEnquiryOpen(true)}
          onOpenLogin={() => setLoginOpen(true)}
        />
        <SchoolStats />
        <AboutSchool />
        <Facilities />
        <AcademicPrograms onOpenEnquiry={() => setEnquiryOpen(true)} />
        <Gallery />
        <Achievements />
        <Testimonials />
        <Contact />
      </main>

      <Footer onOpenEnquiry={() => setEnquiryOpen(true)} />
      <AdmissionModal isOpen={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
}
