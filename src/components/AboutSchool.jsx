import React, { useState } from 'react';
import {
  Target,
  Compass,
  BookCheck,
  Landmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from 'lucide-react';
import aboutImage from '../assets/about-students-teachers.jpg';
import Reveal from './Reveal';

const OBJECTIVES = [
  'Deliver equitable, zero-tuition English-medium education for rural and semi-urban students of Chundi and neighboring mandals.',
  'Cultivate scientific temper, digital fluency, and analytical problem-solving across Classes VI to XII.',
  'Nurture ethical values, civic responsibility, environmental stewardship, and physical fitness.',
  'Empower students with career guidance, EAPCET/NEET/IIT foundation coaching, and vocational readiness.',
];

const GOVT_INITIATIVES = [
  {
    title: 'AP Model School Excellence Mission',
    desc: 'Free English-medium residential & day schooling under the Government of Andhra Pradesh.',
  },
  {
    title: 'Samagra Shiksha & IFP Digital Drive',
    desc: 'Interactive Flat Panels (IFPs), ICT computer labs, and bilingual smart e-content.',
  },
  {
    title: 'PM POSHAN Nutrition & Wellness',
    desc: 'Hygienic hot nutritious mid-day meals, regular medical screening, and RO drinking water.',
  },
  {
    title: 'Student Kits & Merit Scholarships',
    desc: 'Free textbooks, notebooks, uniforms, and state/central merit scholarships for deserving learners.',
  },
];

export default function AboutSchool() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="py-16 lg:py-24 bg-sky-mesh transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Image + Non-Overlapping Highlight Strip */}
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-950/15 dark:shadow-black/50 border-4 border-white dark:border-slate-800">
              <img
                src={aboutImage}
                alt="Dedicated teacher mentoring students at AP Model School Chundi"
                className="w-full h-[340px] sm:h-[400px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06163d]/95 via-[#06163d]/65 to-transparent p-6">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-300">
                  <Sparkles className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                  Student-Centered Pedagogy
                </span>
                <p className="text-sm sm:text-base font-semibold text-white mt-1.5 leading-snug">
                  Personal mentorship from experienced PGT &amp; TGT faculty at Chundi
                </p>
              </div>
            </div>

            {/* Clean Non-Overlapping Stat Cards Below Photo */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="flex items-center gap-3 bg-white dark:bg-[#0d1f47] rounded-2xl p-4 shadow-md border border-slate-200/80 dark:border-slate-700/80">
                <div className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0 font-extrabold text-base">
                  13+
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-[#0a2463] dark:text-white leading-tight">
                    Years of Pride
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Chundi Campus
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white dark:bg-[#0d1f47] rounded-2xl p-4 shadow-md border border-slate-200/80 dark:border-slate-700/80">
                <div className="w-11 h-11 rounded-xl bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-sky-300 flex items-center justify-center shrink-0 font-extrabold text-sm">
                  98.6%
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-[#0a2463] dark:text-white leading-tight">
                    Board Pass
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    SSC &amp; Inter
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Narrative & Vision/Mission */}
          <Reveal delay={120} className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-sky-300 bg-sky-100 dark:bg-blue-900/50 px-3.5 py-1.5 rounded-full">
                About Our School
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a2463] dark:text-white mt-3 leading-tight">
                Welcome to{' '}
                <span className="text-gradient-brand">
                  AP Model School &amp; Junior College, Chundi
                </span>
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mt-4 leading-relaxed text-base">
                Established under the prestigious Andhra Pradesh Model Schools initiative,
                AP Model School &amp; Junior College, Chundi (Valetivaripalem Mandal, SPSR
                Nellore district) delivers private-school caliber English-medium education
                completely free of tuition. Serving over 920 ambitious learners from
                Classes VI to XII, our campus pairs modern smart classrooms and STEM labs
                with caring faculty mentorship.
              </p>
            </div>

            {/* Vision & Mission Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="card-elevated bg-white dark:bg-[#0d1f47] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-700/80">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-sky-300 flex items-center justify-center mb-3">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0a2463] dark:text-white">
                  Our Vision
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  To serve as a premier rural &amp; semi-urban public institution where
                  every student attains academic distinction, fluency, and life readiness.
                </p>
              </div>

              <div className="card-elevated bg-white dark:bg-[#0d1f47] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-700/80">
                <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-900/40 text-orange-600 dark:text-orange-300 flex items-center justify-center mb-3">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0a2463] dark:text-white">
                  Our Mission
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  To unite interactive smart instruction, hands-on science &amp; computer
                  labs, and athletic discipline within a safe, green campus in Chundi.
                </p>
              </div>
            </div>

            {/* Educational Objectives */}
            <div className="bg-white dark:bg-[#0d1f47] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-700/80 shadow-sm">
              <div className="flex items-center gap-2.5 mb-3">
                <BookCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h3 className="text-base font-bold text-[#0a2463] dark:text-white">
                  Core Educational Objectives
                </h3>
              </div>
              <ul className="space-y-2.5">
                {OBJECTIVES.map((obj) => (
                  <li
                    key={obj}
                    className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Expandable Read More Details */}
            {expanded && (
              <div className="bg-white dark:bg-[#0d1f47] rounded-2xl p-6 border border-blue-200 dark:border-blue-800 shadow-md space-y-5 animate-fade-up">
                <div className="flex items-center gap-2.5">
                  <Landmark className="w-5 h-5 text-blue-700 dark:text-sky-300" />
                  <h3 className="text-base font-bold text-[#0a2463] dark:text-white">
                    Government Education Initiatives at Chundi
                  </h3>
                </div>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {GOVT_INITIATIVES.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl bg-sky-50/70 dark:bg-slate-800/70 border border-sky-100 dark:border-slate-700 p-3.5"
                    >
                      <h4 className="text-sm font-bold text-[#0a2463] dark:text-sky-200">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700 pt-3">
                  <strong>Principal&apos;s Note:</strong> &ldquo;At AP Model School, Chundi,
                  we believe rural talent shines brightest when empowered with world-class
                  equipment, dedicated mentors, and equal opportunity.&rdquo;
                </p>
              </div>
            )}

            {/* Read More Button — Proper Rounded-Full Radius */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-[#0a2463] hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-bold shadow-md shadow-blue-900/20 transition-all cursor-pointer"
              >
                <span>{expanded ? 'Show Less' : 'Read More About Initiatives'}</span>
                {expanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              <a
                href="#facilities"
                className="inline-flex items-center h-11 px-4 rounded-full text-sm font-bold text-blue-700 dark:text-sky-300 hover:bg-sky-100/70 dark:hover:bg-white/10 transition-colors"
              >
                Explore Campus Infrastructure &rarr;
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
