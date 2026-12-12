import React, { useEffect, useRef, useState } from 'react';
import {
  Users,
  UserCheck,
  School,
  Monitor,
  FlaskConical,
  BookOpen,
  Trophy,
  Award,
} from 'lucide-react';

const STATS = [
  {
    id: 'students',
    label: 'Total Students',
    value: 920,
    suffix: '+',
    subtext: 'Classes VI to XII enrolled',
    icon: Users,
    accentBg: 'bg-blue-50 dark:bg-blue-900/40',
    accentText: 'text-blue-700 dark:text-sky-300',
    accentBorder: 'border-t-blue-600',
    barGradient: 'from-blue-600 to-sky-400',
    barWidth: '94%',
    dotColor: 'bg-blue-500',
    badge: 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-sky-200',
  },
  {
    id: 'teachers',
    label: 'Total Teachers',
    value: 38,
    suffix: '',
    subtext: 'PGT & TGT certified faculty',
    icon: UserCheck,
    accentBg: 'bg-emerald-50 dark:bg-emerald-900/40',
    accentText: 'text-emerald-600 dark:text-emerald-300',
    accentBorder: 'border-t-emerald-500',
    barGradient: 'from-emerald-500 to-teal-400',
    barWidth: '90%',
    dotColor: 'bg-emerald-500',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
  },
  {
    id: 'classrooms',
    label: 'Classrooms',
    value: 28,
    suffix: '',
    subtext: 'IFP Smart & airy rooms',
    icon: School,
    accentBg: 'bg-sky-50 dark:bg-sky-900/40',
    accentText: 'text-sky-600 dark:text-sky-300',
    accentBorder: 'border-t-sky-500',
    barGradient: 'from-sky-500 to-cyan-400',
    barWidth: '88%',
    dotColor: 'bg-sky-500',
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200',
  },
  {
    id: 'computers',
    label: 'Computer Systems',
    value: 60,
    suffix: '+',
    subtext: 'High-speed LAN & Wi-Fi',
    icon: Monitor,
    accentBg: 'bg-indigo-50 dark:bg-indigo-900/40',
    accentText: 'text-indigo-700 dark:text-indigo-300',
    accentBorder: 'border-t-indigo-600',
    barGradient: 'from-indigo-600 to-blue-400',
    barWidth: '86%',
    dotColor: 'bg-indigo-500',
    badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200',
  },
  {
    id: 'labs',
    label: 'Science Laboratories',
    value: 4,
    suffix: '',
    subtext: 'Physics, Chem, Bio & STEM',
    icon: FlaskConical,
    accentBg: 'bg-orange-50 dark:bg-orange-900/40',
    accentText: 'text-orange-600 dark:text-orange-300',
    accentBorder: 'border-t-orange-500',
    barGradient: 'from-orange-500 to-amber-400',
    barWidth: '92%',
    dotColor: 'bg-orange-500',
    badge: 'bg-orange-100 text-orange-800 dark:bg-orange-900/60 dark:text-orange-200',
  },
  {
    id: 'books',
    label: 'Library Books',
    value: 12500,
    suffix: '+',
    subtext: 'Print & e-learning catalog',
    icon: BookOpen,
    accentBg: 'bg-blue-50 dark:bg-slate-800',
    accentText: 'text-[#0a2463] dark:text-sky-300',
    accentBorder: 'border-t-[#0a2463] dark:border-t-sky-400',
    barGradient: 'from-[#0a2463] to-blue-500',
    barWidth: '89%',
    dotColor: 'bg-blue-600',
    badge: 'bg-slate-100 text-[#0a2463] dark:bg-slate-800 dark:text-sky-200',
  },
  {
    id: 'sports',
    label: 'Sports Facilities',
    value: 10,
    suffix: '',
    subtext: 'Track, courts & playfields',
    icon: Trophy,
    accentBg: 'bg-emerald-50 dark:bg-emerald-900/40',
    accentText: 'text-emerald-600 dark:text-emerald-300',
    accentBorder: 'border-t-emerald-600',
    barGradient: 'from-emerald-600 to-green-400',
    barWidth: '85%',
    dotColor: 'bg-emerald-500',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
  },
  {
    id: 'years',
    label: 'Years of Excellence',
    value: 13,
    suffix: '+',
    subtext: 'Serving Chundi since 2013',
    icon: Award,
    accentBg: 'bg-orange-50 dark:bg-orange-900/40',
    accentText: 'text-orange-600 dark:text-orange-300',
    accentBorder: 'border-t-orange-500',
    barGradient: 'from-orange-500 to-rose-400',
    barWidth: '95%',
    dotColor: 'bg-orange-500',
    badge: 'bg-orange-100 text-orange-800 dark:bg-orange-900/60 dark:text-orange-200',
  },
];

function AnimatedCounter({ target, suffix, isVisible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let startTime = null;
    const duration = 1500;
    let rafId;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, isVisible]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function SchoolStats() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="infrastructure"
      ref={sectionRef}
      aria-label="School Key Statistics"
      className="relative z-20 -mt-10 sm:-mt-14 pb-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="bg-white/95 dark:bg-[#091736]/95 backdrop-blur-xl rounded-3xl p-5 sm:p-8 shadow-2xl shadow-blue-950/10 dark:shadow-black/50 border border-slate-200/80 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-sky-300 bg-sky-100 dark:bg-blue-900/50 px-3.5 py-1 rounded-full">
                Institutional Dashboard
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0a2463] dark:text-white mt-2">
                AP Model School, Chundi &mdash; Key Metrics at a Glance
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
              Academic Session 2026–27 &bull; Verified Govt. Data
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {STATS.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.id}
                  style={{ transitionDelay: `${index * 75}ms` }}
                  className={`card-elevated rounded-2xl bg-white dark:bg-[#0d1f47] border border-slate-200/80 dark:border-slate-700/80 border-t-4 ${stat.accentBorder} p-5 flex flex-col justify-between group transition-all duration-700 ${
                    isVisible
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-6 scale-95'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl ${stat.accentBg} ${stat.accentText} flex items-center justify-center animate-metric-icon group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full ${stat.badge}`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${stat.dotColor} animate-pulse`}
                      />
                      Active
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="text-3xl font-extrabold text-[#0a2463] dark:text-white tracking-tight">
                      <AnimatedCounter
                        target={stat.value}
                        suffix={stat.suffix}
                        isVisible={isVisible}
                      />
                    </div>
                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mt-1">
                      {stat.label}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {stat.subtext}
                    </p>
                  </div>

                  {/* Animated Progress Bar */}
                  <div className="mt-4 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`relative h-full rounded-full bg-gradient-to-r ${stat.barGradient} metric-shimmer transition-all duration-1000 ease-out`}
                      style={{
                        width: isVisible ? stat.barWidth : '0%',
                        transitionDelay: `${index * 90 + 200}ms`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
