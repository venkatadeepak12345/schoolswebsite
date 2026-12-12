import React from 'react';
import {
  Award,
  Medal,
  Trophy,
  Music,
  Atom,
  Lightbulb,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const ACHIEVEMENTS = [
  {
    id: 'academics',
    category: 'Academic Achievements',
    year: '2025–26',
    title: '98.6% SSC & Inter Results with District Toppers',
    detail:
      'Consistent 10/10 GPA achievers in Class X SSC and top rankers in Intermediate MPC & BiPC from AP Model School, Chundi.',
    icon: Award,
    accent: 'bg-blue-600 text-white',
    badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/50 dark:text-sky-300',
  },
  {
    id: 'awards',
    category: 'Student Awards',
    year: '2026',
    title: 'NMMS & State Merit Scholarship Winners',
    detail:
      'Over 24 talented students from Chundi qualified for the National Means-cum-Merit Scholarship and state talent awards.',
    icon: Medal,
    accent: 'bg-orange-500 text-white',
    badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300',
  },
  {
    id: 'sports',
    category: 'Sports Competitions',
    year: '2025',
    title: 'District & Zone U-17 Athletics & Kabaddi Gold',
    detail:
      'Our boys & girls teams won top medals at the SPSR Nellore District School Games in athletics, volleyball, and football.',
    icon: Trophy,
    accent: 'bg-emerald-600 text-white',
    badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300',
  },
  {
    id: 'cultural',
    category: 'Cultural Events',
    year: '2026',
    title: '1st Prize in District Youth Folk Arts & Elocution',
    detail:
      'Honored at Independence & Republic Day mandal/district showcases for Kuchipudi folk performances and English debate.',
    icon: Music,
    accent: 'bg-indigo-600 text-white',
    badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300',
  },
  {
    id: 'science',
    category: 'Science Exhibitions',
    year: '2025',
    title: 'INSPIRE – MANAK State Science Fair Selection',
    detail:
      'Low-cost solar-powered drip irrigation and water purification model crafted in our school science lab won district honors.',
    icon: Atom,
    accent: 'bg-sky-600 text-white',
    badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300',
  },
  {
    id: 'projects',
    category: 'Student Projects',
    year: '2026',
    title: 'Eco-Smart Campus & STEM Robotics Prototypes',
    detail:
      'Student innovators engineered rainwater harvesting sensors, solar lanterns, and digital quiz apps in the computer lab.',
    icon: Lightbulb,
    accent: 'bg-[#0a2463] text-white',
    badge: 'bg-slate-100 text-[#0a2463] dark:bg-slate-800 dark:text-sky-200',
  },
];

const WHY_CHOOSE_US = [
  {
    title: 'Quality English-Medium Education',
    desc: 'Competency-driven curriculum matching top private institutions with continuous faculty mentorship.',
  },
  {
    title: 'Qualified PGT & TGT Teachers',
    desc: 'State-selected, dedicated faculty trained in interactive smart-board pedagogy.',
  },
  {
    title: 'Zero-Tuition & Affordable',
    desc: 'Free government education with textbooks, mid-day nutrition, and merit scholarships.',
  },
  {
    title: 'Digital & Smart Learning',
    desc: '28 smart classrooms, 60+ networked computers, and interactive DIKSHA digital content.',
  },
  {
    title: 'Practical STEM Education',
    desc: 'Dedicated Physics, Chemistry, Biology, and computer labs focused on real experimentation.',
  },
  {
    title: 'Sports & Extracurriculars',
    desc: '2.8-acre playground, athletic track, NCC, Eco-Club, and cultural arts training.',
  },
  {
    title: 'Inclusive Learning Environment',
    desc: 'Safe, barrier-free campus in Chundi celebrating equal opportunity and student wellness.',
  },
];

export default function Achievements() {
  return (
    <div id="achievements">
      {/* Achievements & Activities Section */}
      <section className="py-16 lg:py-24 bg-slate-50 dark:bg-[#061026] border-t border-slate-200/70 dark:border-slate-800/80 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-300 bg-orange-100 dark:bg-orange-900/40 px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              Pride &amp; Milestones
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a2463] dark:text-white mt-3">
              Student Achievements &amp;{' '}
              <span className="text-gradient-brand">Campus Activities</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mt-3 text-base">
              Celebrating excellence at AP Model School, Chundi across SSC &amp;
              Intermediate results, science exhibitions, sports tournaments, and cultural
              showcases.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACHIEVEMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.id}
                  className="card-elevated bg-white dark:bg-[#0d1f47] rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div
                        className={`w-12 h-12 rounded-2xl ${item.accent} flex items-center justify-center shadow-md`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full ${item.badge}`}
                      >
                        {item.year}
                      </span>
                    </div>

                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400">
                      {item.category}
                    </p>
                    <h3 className="text-lg font-extrabold text-[#0a2463] dark:text-white mt-1 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    <span>Verified School Record</span>
                    <span>&bull; Chundi Campus</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Our Government School Section */}
      <section className="py-16 lg:py-20 bg-navy-gradient text-white relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-sky-400/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-orange-500/15 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-200 bg-white/10 border border-white/20 px-3.5 py-1.5 rounded-full">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Why Choose Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                Why Choose{' '}
                <span className="text-sky-300">AP Model School, Chundi?</span>
              </h2>
              <p className="text-sky-100/90 leading-relaxed text-base">
                We unite the trust, inclusivity, and zero-tuition affordability of a
                premier Andhra Pradesh Government Model School with modern smart
                technology, equipment, and academic rigor.
              </p>
              <div className="rounded-2xl bg-white/10 border border-white/15 p-5">
                <p className="text-sm font-semibold text-white">
                  &ldquo;Equal opportunity is our promise — world-class infrastructure is
                  our standard.&rdquo;
                </p>
                <p className="text-xs text-sky-300 mt-1">
                  Premier Public English-Medium Campus &bull; SPSR Nellore District
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {WHY_CHOOSE_US.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className={`rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4.5 hover:bg-white/15 transition-colors ${
                    index === WHY_CHOOSE_US.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-base font-bold text-white">{pillar.title}</h3>
                      <p className="text-xs sm:text-sm text-sky-100/85 mt-1 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
