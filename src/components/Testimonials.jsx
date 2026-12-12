import React, { useState } from 'react';
import {
  Quote,
  Star,
  MessageSquareQuote,
  GraduationCap,
  Users,
  BookOpenCheck,
} from 'lucide-react';
import Reveal from './Reveal';

const TESTIMONIALS = [
  {
    id: 1,
    role: 'Student',
    name: 'K. Sai Keerthana',
    initials: 'SK',
    designation: 'Class XII (BiPC) • District Merit Ranker 97.2%',
    avatarBg: 'from-blue-600 to-[#0a2463]',
    RoleIcon: GraduationCap,
    rating: 5,
    quote:
      'Our smart classrooms and well-equipped Physics, Chemistry, and Biology labs at AP Model School, Chundi helped me master every concept practically. Teachers personally mentor us for board and NEET exams.',
    badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-sky-200',
  },
  {
    id: 2,
    role: 'Parent',
    name: 'Venkateswara Rao M.',
    initials: 'VR',
    designation: 'Parent of Karthikeya (Class VIII, Chundi)',
    avatarBg: 'from-emerald-500 to-green-700',
    RoleIcon: Users,
    rating: 5,
    quote:
      'Seeing a government school right here in Chundi with 60+ computers, RO drinking water, clean washrooms, and an expansive sports ground gives every parent tremendous confidence. Truly equals top private schools.',
    badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
  },
  {
    id: 3,
    role: 'Teacher',
    name: 'S. Padmavathi',
    initials: 'SP',
    designation: 'Senior PGT Mathematics • AP Model School Chundi',
    avatarBg: 'from-orange-500 to-amber-600',
    RoleIcon: BookOpenCheck,
    rating: 5,
    quote:
      'Teaching with interactive smart boards and having access to our 12,500-book library transforms student engagement. Our learners show remarkable curiosity, discipline, and academic hunger.',
    badgeColor: 'bg-orange-100 text-orange-800 dark:bg-orange-900/60 dark:text-orange-200',
  },
  {
    id: 4,
    role: 'Student',
    name: 'P. Charan Teja',
    initials: 'CT',
    designation: 'Class X • District Athletics Gold Medalist',
    avatarBg: 'from-sky-500 to-blue-700',
    RoleIcon: GraduationCap,
    rating: 5,
    quote:
      'Between our 200-meter running track, football ground, and encouraging PET faculty, I won district gold while scoring 9.8 GPA in SSC pre-boards. Proud to be a student of APMS Chundi.',
    badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-sky-200',
  },
  {
    id: 5,
    role: 'Parent',
    name: 'Lakshmi Narasamma',
    initials: 'LN',
    designation: 'Parent of Divya Sri (Class IX)',
    avatarBg: 'from-teal-500 to-emerald-700',
    RoleIcon: Users,
    rating: 5,
    quote:
      'Free English-medium education, textbooks, nutritious meals, and safe campus supervision mean our daughter gets top-quality schooling right near home without heavy private school fees.',
    badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
  },
  {
    id: 6,
    role: 'Teacher',
    name: 'B. Srinivasa Reddy',
    initials: 'SR',
    designation: 'Computer Science & STEM Lab Coordinator',
    avatarBg: 'from-indigo-600 to-[#0a2463]',
    RoleIcon: BookOpenCheck,
    rating: 5,
    quote:
      'In our computer lab and science exhibition club, students build real solar and robotics prototypes. Bringing modern technology to rural youth in Chundi is deeply fulfilling.',
    badgeColor: 'bg-orange-100 text-orange-800 dark:bg-orange-900/60 dark:text-orange-200',
  },
];

const FILTERS = ['All', 'Student', 'Parent', 'Teacher'];

export default function Testimonials() {
  const [filter, setFilter] = useState('All');

  const items =
    filter === 'All'
      ? TESTIMONIALS.slice(0, 3)
      : TESTIMONIALS.filter((t) => t.role === filter);

  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-sky-mesh transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-sky-300 bg-sky-100 dark:bg-blue-900/50 px-3.5 py-1.5 rounded-full">
              <MessageSquareQuote className="w-3.5 h-3.5 text-orange-500" />
              Community Voices
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a2463] dark:text-white mt-3">
              Trusted by Students, Parents &amp;{' '}
              <span className="text-gradient-brand">Educators</span>
            </h2>
          </div>

          {/* Filter Pills — Consistent Rounded-Full Radius */}
          <div className="flex flex-wrap gap-1.5 bg-white dark:bg-[#0d1f47] p-1.5 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm self-start md:self-end">
            {FILTERS.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setFilter(role)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  filter === role
                    ? 'bg-[#0a2463] dark:bg-blue-600 text-white shadow'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0a2463] dark:hover:text-white'
                }`}
              >
                {role === 'All' ? 'Featured Voices' : `${role}s`}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => {
            const RoleIcon = item.RoleIcon;
            return (
              <article
                key={item.id}
                className="card-elevated bg-white dark:bg-[#0d1f47] rounded-3xl p-6 sm:p-7 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-orange-400">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-orange-400" />
                      ))}
                    </div>
                    <Quote className="w-8 h-8 text-sky-200 dark:text-blue-900" />
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-[15px] leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3.5 mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
                  <div
                    className={`relative w-13 h-13 rounded-2xl bg-gradient-to-br ${item.avatarBg} text-white font-extrabold text-base flex items-center justify-center shadow-md shrink-0`}
                  >
                    <span>{item.initials}</span>
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white dark:bg-slate-900 shadow flex items-center justify-center">
                      <RoleIcon className="w-3 h-3 text-[#0a2463] dark:text-sky-300" />
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-extrabold text-[#0a2463] dark:text-white truncate">
                        {item.name}
                      </h3>
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${item.badgeColor}`}
                      >
                        {item.role}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {item.designation}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
