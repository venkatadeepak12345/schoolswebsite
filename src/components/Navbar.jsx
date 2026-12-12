import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Menu,
  X,
  ArrowRight,
  Phone,
  Clock,
  Award,
  Sun,
  Moon,
  LogIn,
} from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Infrastructure', href: '#infrastructure' },
  { label: 'Academics', href: '#academics' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact Us', href: '#contact' },
];

export default function Navbar({
  theme,
  onToggleTheme,
  onOpenEnquiry,
  onOpenLogin,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href) => {
    setActiveSection(href);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Info Strip */}
      <div className="bg-[#06163d] dark:bg-[#020817] text-sky-100 text-xs py-2 px-4 hidden md:block border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Award className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span>
                AP Model School &amp; Junior College, Chundi &bull; UDISE: 28185100706
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-sky-200 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Mon – Sat: 8:45 AM – 4:00 PM</span>
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="tel:+917032996518"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-sky-300 shrink-0" />
              <span>+91 70329 96518</span>
            </a>
            <span className="text-emerald-300 font-semibold whitespace-nowrap">
              Admissions Open 2026–27
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav
        aria-label="Primary Navigation"
        className={`transition-all duration-300 ${
          isScrolled
            ? 'glass-nav shadow-lg shadow-blue-950/10 dark:shadow-black/40 border-b border-slate-200/80 dark:border-slate-800/80 py-2.5'
            : 'bg-white dark:bg-[#07132b] border-b border-slate-100 dark:border-slate-800/70 py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {/* Government School Logo & Name */}
          <a
            href="#home"
            onClick={() => handleLinkClick('#home')}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-navy-gradient text-white shadow-md shadow-blue-900/25 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-5 h-5 text-sky-200" />
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-orange-500 border-2 border-white dark:border-[#07132b] flex items-center justify-center">
                <span className="w-1 h-1 rounded-full bg-white" />
              </span>
            </div>
            <div className="leading-tight whitespace-nowrap">
              <span className="block text-[14px] sm:text-[15px] font-extrabold text-[#0a2463] dark:text-white tracking-tight">
                AP Model School
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-sky-400">
                Chundi &bull; Classes VI–XII
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links — Same Baseline Alignment & Pill Radius */}
          <ul className="hidden xl:flex items-center justify-center gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <li key={item.label} className="flex items-center">
                  <a
                    href={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    className={`inline-flex items-center h-9 px-3 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all ${
                      isActive
                        ? 'text-blue-700 dark:text-sky-300 bg-sky-100/90 dark:bg-blue-900/50'
                        : 'text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-sky-300 hover:bg-slate-100 dark:hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Controls: Theme Toggle, Login, Admission CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Dark / Light Theme Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-amber-300 hover:bg-sky-50 dark:hover:bg-slate-700 hover:border-blue-300 dark:hover:border-sky-500 transition-all cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4.5 h-4.5" />
              ) : (
                <Moon className="w-4.5 h-4.5 text-[#0a2463]" />
              )}
            </button>

            {/* Portal Login Button */}
            <button
              type="button"
              onClick={onOpenLogin}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-full border border-blue-200 dark:border-blue-800 bg-sky-50 dark:bg-blue-950/60 hover:bg-[#0a2463] dark:hover:bg-blue-600 text-[#0a2463] dark:text-sky-200 hover:text-white text-xs sm:text-[13px] font-bold whitespace-nowrap transition-all cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 shrink-0" />
              <span>Login</span>
            </button>

            {/* Admission / Enquiry CTA */}
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 h-10 px-4 sm:px-5 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-xs sm:text-[13px] font-bold whitespace-nowrap shadow-md shadow-orange-500/25 hover:shadow-lg hover:shadow-orange-500/30 transition-all cursor-pointer"
            >
              <span>Admission / Enquiry</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>

            {/* Mobile / Tablet Drawer Toggle */}
            <button
              type="button"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#07132b] px-4 pt-4 pb-5 shadow-xl">
            <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => handleLinkClick(item.href)}
                      className={`block text-center px-3 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-sky-100 dark:bg-blue-900/60 text-blue-700 dark:text-sky-300'
                          : 'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-slate-800 hover:text-blue-700'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="grid sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenLogin();
                }}
                className="w-full inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-blue-200 dark:border-blue-800 bg-sky-50 dark:bg-blue-950/60 text-[#0a2463] dark:text-sky-200 text-sm font-bold cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Portal Login</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEnquiry();
                }}
                className="w-full inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-bold shadow-md shadow-orange-500/25 cursor-pointer"
              >
                <span>Admission / Enquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
