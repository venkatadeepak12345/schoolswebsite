import React from 'react';
import {
  GraduationCap,
  MapPin,
  Phone,
  ArrowUp,
  ExternalLink,
  ArrowRight,
  Mail,
} from 'lucide-react';
import heroCampusImg from '../assets/hero-campus.jpg';

const CURRENT_YEAR = new Date().getFullYear();

const MAP_EMBED_URL =
  'https://www.google.com/maps?q=AP%20Model%20School%20Chundi%20Valetivaripalem%20SPSR%20Nellore%20Andhra%20Pradesh%20523116&output=embed';
const MAP_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=AP+Model+School+Chundi+Valetivaripalem+Andhra+Pradesh+523116';

const SOCIAL_LINKS = [
  {
    label: 'Facebook',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.6c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4z" />
      </svg>
    ),
  },
  {
    label: 'X / Twitter',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.4 28.4 0 0 0 22 12a28.4 28.4 0 0 0-.4-4.8zM10 15.2V8.8l5.2 3.2L10 15.2z" />
      </svg>
    ),
  },
];

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Infrastructure', href: '#infrastructure' },
  { label: 'Academic Programs', href: '#academics' },
  { label: 'School Gallery', href: '#gallery' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact Us', href: '#contact' },
];

const FACILITY_LINKS = [
  'Smart Classrooms',
  'Computer Laboratory',
  'Science Laboratory',
  'School Library',
  'School Equipment',
  'Playground & Sports',
  'Drinking Water & Sanitation',
];

export default function Footer({ onOpenEnquiry }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#09295e] dark:bg-[#030b1e] text-sky-100 border-t border-white/10">
      {/* Top CTA Banner with Subtle Campus Image Backdrop */}
      <div className="relative overflow-hidden border-b border-white/15">
        <img
          src={heroCampusImg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#082557] via-[#0c3576]/92 to-[#0b316b]/80" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-300 mb-2">
              Admissions &amp; Campus Visits
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              Take the next step with our school
            </h2>
            <p className="text-sm sm:text-base text-sky-100/90 mt-2">
              Join AP Model School &amp; Junior College, Chundi — Classes VI to XII with
              smart classrooms, STEM labs, and tuition-free quality education.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#06163d] font-extrabold text-sm shadow-lg shadow-amber-500/20 transition-all"
            >
              <span>Contact the school</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold text-sm backdrop-blur-md transition-all cursor-pointer"
            >
              <span>Admission Enquiry</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* School Brand & Contact Summary */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-blue-500 flex items-center justify-center text-white shadow-lg shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-base sm:text-lg font-extrabold text-white leading-tight">
                  AP Model School &amp; Junior College
                </span>
                <span className="block text-xs font-semibold tracking-wide text-sky-300 mt-0.5">
                  Chundi &bull; Classes VI–XII
                </span>
              </div>
            </a>

            <div className="space-y-2.5 text-sm text-sky-100/90">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                <span>
                  Chundi village, Valetivaripalem Mandal,
                  <br />
                  SPSR Nellore district, Andhra Pradesh 523116
                </span>
              </p>

              <div className="flex flex-col gap-1.5 pt-1">
                <a
                  href="tel:+917032996518"
                  className="inline-flex items-center gap-2.5 text-white font-semibold hover:text-amber-300 underline decoration-sky-300/60 underline-offset-4 transition-colors w-fit"
                >
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>+91 70329 96518</span>
                </a>
                <a
                  href="tel:+919440929729"
                  className="inline-flex items-center gap-2.5 text-white font-semibold hover:text-amber-300 underline decoration-sky-300/60 underline-offset-4 transition-colors w-fit"
                >
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>+91 94409 29729</span>
                </a>
              </div>

              <p className="flex items-center gap-2.5 pt-1">
                <Mail className="w-4 h-4 text-sky-300 shrink-0" />
                <span>apmschundi@gmail.com</span>
              </p>

              <div className="pt-1">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sky-200 hover:text-amber-300 font-semibold underline underline-offset-4 transition-colors"
                >
                  <span>Contact &amp; directions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map(({ label, svg }) => (
                <a
                  key={label}
                  href="#contact"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-amber-400 text-sky-100 hover:text-[#06163d] flex items-center justify-center transition-colors"
                >
                  {svg}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-sky-300 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sky-100/85 hover:text-amber-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Facilities */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-sky-300 mb-4">
              Infrastructure &amp; Facilities
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FACILITY_LINKS.map((item) => (
                <li key={item}>
                  <a
                    href="#facilities"
                    className="text-sky-100/85 hover:text-amber-300 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Exact School Map in Footer */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-sky-300">
                School Location Map
              </h3>
              <a
                href={MAP_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-amber-300 hover:text-amber-200"
              >
                <span>Open Map</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/20 shadow-xl bg-slate-900">
              <iframe
                title="AP Model School Chundi Footer Location Map"
                src={MAP_EMBED_URL}
                className="w-full h-48 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="text-xs text-sky-200/80">
              UDISE Code: <strong className="text-white">28185100706</strong> &bull;
              Dept. of School Education, AP
            </p>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sky-200/85">
          <p className="text-center sm:text-left">
            &copy; {CURRENT_YEAR} AP Model School &amp; Junior College, Chundi. All rights
            reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="inline-flex items-center gap-2 px-4 h-9 rounded-full bg-white/10 hover:bg-amber-400 text-white hover:text-[#06163d] font-bold transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
