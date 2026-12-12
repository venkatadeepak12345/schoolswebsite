import React from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  LogIn,
} from 'lucide-react';
import heroCampus from '../assets/hero-campus.jpg';

export default function Hero({ onOpenEnquiry, onOpenLogin }) {
  return (
    <section
      id="home"
      className="relative min-h-[650px] lg:min-h-[730px] flex items-center overflow-hidden bg-[#06163d]"
    >
      {/* Full-Width Animated School Campus Background Image */}
      <img
        src={heroCampus}
        alt="AP Model School and Junior College Chundi Campus"
        className="absolute inset-0 w-full h-full object-cover object-center animate-hero-bg"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-hero-overlay" />

      {/* Decorative Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sky-400/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 w-80 h-80 rounded-full bg-orange-500/20 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Highlighted Welcome Pill */}
            <div className="animate-fade-up inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/15 border border-sky-300/40 text-sky-50 text-xs sm:text-sm font-semibold backdrop-blur-md shadow-lg shadow-blue-950/30">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <Sparkles className="w-4 h-4 text-orange-400 shrink-0" />
              <span>
                Welcome to AP Model School &amp; Junior College, Chundi &bull; Govt. of AP
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="animate-fade-up-delay-1 text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] drop-shadow-sm">
              Empowering Young Minds Through{' '}
              <span className="text-gradient-hero">Quality Education</span>
            </h1>

            {/* Subtitle & Tagline */}
            <p className="animate-fade-up-delay-2 text-base sm:text-lg lg:text-xl text-sky-100/95 max-w-2xl leading-relaxed">
              Building a brighter future at AP Model School, Chundi through knowledge,
              innovation, discipline, and equal educational opportunities — featuring
              smart classrooms, science labs, computer systems, and expansive sports grounds.
            </p>

            {/* Quick Highlights */}
            <div className="animate-fade-up-delay-2 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-sky-100 font-medium pt-1">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Smart Digital Classrooms</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Free English-Medium Govt. Education</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Classes VI to XII &bull; SPSR Nellore</span>
              </span>
            </div>

            {/* Highlighted CTA Buttons */}
            <div className="animate-fade-up-delay-3 flex flex-wrap items-center gap-3.5 pt-3">
              <a
                href="#about"
                className="animate-cta-glow inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-sm sm:text-base transition-all hover:-translate-y-0.5"
              >
                <span>Explore Our School</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#facilities"
                className="inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/35 font-bold text-sm sm:text-base backdrop-blur-md transition-all hover:-translate-y-0.5"
              >
                <Building2 className="w-4 h-4 text-sky-300" />
                <span>View Facilities</span>
              </a>

              <button
                type="button"
                onClick={onOpenLogin}
                className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full bg-sky-500/20 hover:bg-sky-500/35 border border-sky-300/35 text-sky-100 hover:text-white font-bold text-sm backdrop-blur-md transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4 text-sky-300" />
                <span>Portal Login</span>
              </button>
            </div>
          </div>

          {/* Right Highlight Floating Card */}
          <div className="lg:col-span-4 hidden lg:block animate-fade-up-delay-2">
            <div className="glass-dark rounded-3xl p-6 border border-white/25 text-white shadow-2xl space-y-5 animate-float-slow">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-sky-300 font-bold">
                    AP Model School, Chundi
                  </p>
                  <h2 className="text-lg font-bold text-white mt-0.5">
                    Campus Snapshot 2026
                  </h2>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-emerald-300" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-2xl bg-white/10 p-3.5 border border-white/10">
                  <p className="text-2xl font-extrabold text-white">98.6%</p>
                  <p className="text-xs text-sky-200 mt-0.5">SSC &amp; Inter Pass</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3.5 border border-white/10">
                  <p className="text-2xl font-extrabold text-orange-300">28</p>
                  <p className="text-xs text-sky-200 mt-0.5">Smart Classrooms</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3.5 border border-white/10">
                  <p className="text-2xl font-extrabold text-emerald-300">60+</p>
                  <p className="text-xs text-sky-200 mt-0.5">Computer Systems</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3.5 border border-white/10">
                  <p className="text-2xl font-extrabold text-sky-300">5.5 Ac</p>
                  <p className="text-xs text-sky-200 mt-0.5">Green Campus</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenEnquiry}
                className="w-full text-left rounded-2xl bg-gradient-to-r from-emerald-500/25 to-sky-500/25 hover:from-emerald-500/35 hover:to-sky-500/35 border border-emerald-400/35 p-3.5 text-xs text-sky-100 leading-relaxed transition-colors cursor-pointer"
              >
                <strong className="text-white block">
                  Admissions Open 2026–27 &rarr;
                </strong>
                <span>
                  Click here to register an Admission Enquiry for Classes VI–XII.
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
