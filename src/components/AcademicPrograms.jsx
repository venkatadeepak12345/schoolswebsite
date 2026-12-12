import React from 'react';
import {
  BookOpenCheck,
  Layers,
  GraduationCap,
  Laptop,
  Microscope,
  Palette,
  ArrowRight,
  Check,
} from 'lucide-react';
import Reveal from './Reveal';

const PROGRAMS = [
  {
    id: 'primary',
    title: 'Primary Foundation Bridge',
    grades: 'Pre-VI Readiness',
    icon: BookOpenCheck,
    accent: 'from-sky-500 to-blue-600',
    bgSoft: 'bg-sky-50 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300',
    description:
      'Foundational literacy, English communication bridge, mathematical reasoning, and joyful activity-based orientation for incoming scholars.',
    highlights: ['English Medium Bridge', 'Foundational Numeracy', 'Free Textbooks & Kits'],
  },
  {
    id: 'upper-primary',
    title: 'Upper Primary Education',
    grades: 'Classes VI – VIII',
    icon: Layers,
    accent: 'from-blue-600 to-[#0a2463]',
    bgSoft: 'bg-blue-50 text-blue-700 dark:bg-blue-900/50 dark:text-sky-300',
    description:
      'Strong conceptual grounding in Mathematics, General Science, Social Studies, Telugu, Hindi, English, and foundational computing.',
    highlights: ['STEM Discovery Labs', 'Coding & Digital Basics', 'NMMS Olympiad Coaching'],
  },
  {
    id: 'secondary',
    title: 'Secondary & Inter Streams',
    grades: 'Classes IX – XII',
    icon: GraduationCap,
    accent: 'from-[#0a2463] to-indigo-700',
    bgSoft: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300',
    description:
      'SSC Board & Intermediate excellence across MPC, BiPC, CEC, and MEC streams with dedicated EAPCET, JEE, and NEET guidance.',
    highlights: ['MPC, BiPC, CEC & MEC', '98.6% SSC & Inter Pass', 'Competitive Exam Mentorship'],
  },
  {
    id: 'digital-learning',
    title: 'Digital Learning',
    grades: 'All Grades',
    icon: Laptop,
    accent: 'from-cyan-500 to-blue-600',
    bgSoft: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-900/50 dark:text-cyan-300',
    description:
      'Interactive Flat Panels (IFPs), audio-visual smart classrooms, 1:1 computer lab periods, and DIKSHA digital curriculum access.',
    highlights: ['28 Smart Classrooms', '1:1 Computer Lab Sessions', 'Interactive Simulations'],
  },
  {
    id: 'practical-education',
    title: 'Practical Education',
    grades: 'Hands-On STEM',
    icon: Microscope,
    accent: 'from-emerald-500 to-green-600',
    bgSoft: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300',
    description:
      'Experiment-first learning in Physics, Chemistry, Biology, robotics prototypes, and vocational skill workshops.',
    highlights: ['Weekly Lab Experiments', 'Science & Robotics Club', 'Skill & Vocational Modules'],
  },
  {
    id: 'extracurricular',
    title: 'Extracurricular Activities',
    grades: 'Beyond Books',
    icon: Palette,
    accent: 'from-orange-500 to-amber-600',
    bgSoft: 'bg-orange-50 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300',
    description:
      'Vibrant clubs in athletics, football, cricket, music, folk arts, debate, NCC, Eco-Club, and community leadership.',
    highlights: ['10+ Sports & Athletics', 'NCC, Scouts & Eco-Club', 'Annual Cultural & Science Fest'],
  },
];

export default function AcademicPrograms({ onOpenEnquiry }) {
  return (
    <section
      id="academics"
      className="py-16 lg:py-24 bg-slate-50 dark:bg-[#061026] border-y border-slate-200/70 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-sky-300 bg-sky-100 dark:bg-blue-900/50 px-3.5 py-1.5 rounded-full">
            Academic Excellence
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a2463] dark:text-white mt-3">
            Structured Academic Programs at{' '}
            <span className="text-gradient-brand">AP Model School, Chundi</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mt-3 text-base leading-relaxed">
            From upper primary fundamentals to Intermediate specialization, our English-medium
            curriculum blends academic rigor with digital and practical mastery.
          </p>
        </Reveal>

        {/* Programs Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROGRAMS.map((program) => {
            const Icon = program.icon;
            return (
              <div
                key={program.id}
                className="card-elevated bg-white dark:bg-[#0d1f47] rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Top Gradient Accent Bar */}
                <div
                  className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${program.accent}`}
                />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-5 pt-1">
                    <div
                      className={`w-13 h-13 rounded-2xl ${program.bgSoft} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[#0a2463] dark:text-sky-200">
                      {program.grades}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-[#0a2463] dark:text-white">
                    {program.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">
                    {program.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4">
                    {program.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        <span className="w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-3">
                  <button
                    type="button"
                    onClick={onOpenEnquiry}
                    className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-sky-50 dark:bg-blue-900/40 hover:bg-[#0a2463] dark:hover:bg-blue-600 text-xs font-bold text-blue-700 dark:text-sky-300 hover:text-white transition-all cursor-pointer"
                  >
                    <span>Enquire About Curriculum</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
