import React, { useState } from 'react';
import {
  MonitorPlay,
  Cpu,
  FlaskConical,
  BookOpen,
  Trophy,
  Package,
  Droplets,
  Trees,
  ArrowUpRight,
  CheckCircle2,
  X,
  Sparkles,
  ShieldCheck,
  Armchair,
  Projector,
  Printer,
  Microscope,
} from 'lucide-react';

import smartClassroomImg from '../assets/facility-smart-classroom.jpg';
import computerLabImg from '../assets/facility-computer-lab.jpg';
import scienceLabImg from '../assets/facility-science-lab.jpg';
import libraryImg from '../assets/facility-library.jpg';
import playgroundImg from '../assets/facility-playground.jpg';
import equipmentImg from '../assets/facility-equipment.jpg';
import waterSanitationImg from '../assets/facility-water-sanitation.jpg';
import campusImg from '../assets/hero-campus.jpg';

const FACILITIES = [
  {
    id: 'smart-classrooms',
    code: 'A',
    category: 'Learning Spaces',
    title: 'Smart Classrooms',
    tagline: '28 Spacious, Digitally Enabled Learning Rooms',
    image: smartClassroomImg,
    icon: MonitorPlay,
    badgeColor: 'bg-blue-600',
    description:
      'Bright, airy classrooms at AP Model School, Chundi featuring ergonomic student desks and benches, interactive smart boards, projectors, dual blackboards & whiteboards, and proper ventilation.',
    highlights: [
      'Spacious, well-lit classrooms with natural cross-ventilation',
      'Ergonomic wooden & steel student desks and benches',
      'Dual green blackboard and marker whiteboard panels',
      'Interactive smart boards (IFPs) and ceiling-mounted HD projectors',
      'Energy-efficient LED lighting and high-speed ceiling fans',
    ],
    specs: {
      Capacity: '40 Students / Room',
      Count: '28 Classrooms',
      Tech: 'Interactive Smart Boards + Audio',
    },
  },
  {
    id: 'computer-lab',
    code: 'B',
    category: 'STEM & Tech',
    title: 'Computer Laboratory',
    tagline: '60+ Desktop Workstations & Fiber Connectivity',
    image: computerLabImg,
    icon: Cpu,
    badgeColor: 'bg-indigo-600',
    description:
      'Equipped with modern desktop computers, ergonomic computer tables and chairs, enterprise networking hardware, broadband internet, and guided coding & IT skill sessions.',
    highlights: [
      '60+ modern desktop computers with UPS power backup',
      'Dedicated ergonomic computer tables and chairs',
      'Managed LAN switches, Wi-Fi routers, and networking gear',
      'High-speed broadband internet connectivity',
      'Hands-on coding, office tools, and digital literacy instruction',
    ],
    specs: {
      Systems: '60+ Desktop PCs',
      Ratio: '1:1 Student-Computer Ratio',
      Network: '100 Mbps Fiber + Managed LAN',
    },
  },
  {
    id: 'science-lab',
    code: 'C',
    category: 'STEM & Tech',
    title: 'Science Laboratory',
    tagline: 'Dedicated Physics, Chemistry & Biology Wings',
    image: scienceLabImg,
    icon: FlaskConical,
    badgeColor: 'bg-emerald-600',
    description:
      'Separate Physics, Chemistry, and Biology laboratories stocked with precision apparatus, compound microscopes, glassware, and supervised practical experiments.',
    highlights: [
      'Physics laboratory with optical benches, meters, and circuit kits',
      'Chemistry laboratory with reagent racks, glassware, and fume safety',
      'Biology laboratory with compound microscopes and anatomical models',
      'Certified laboratory safety instruments and first-aid kits',
      'Weekly scheduled practical learning activities for Classes VI–XII',
    ],
    specs: {
      Labs: '4 Specialized STEM Labs',
      Safety: 'Ventilation & Fire Safety',
      Focus: '100% Hands-on Practicals',
    },
  },
  {
    id: 'library',
    code: 'D',
    category: 'Learning Spaces',
    title: 'School Library',
    tagline: '12,500+ Books & Digital E-Learning Zone',
    image: libraryImg,
    icon: BookOpen,
    badgeColor: 'bg-sky-600',
    description:
      'A serene, sunlit reading hall featuring tall bookshelves, clean reading tables and chairs, encyclopedias, competitive exam guides, and digital learning terminals.',
    highlights: [
      '12,500+ textbooks, reference volumes, journals, and storybooks',
      'Spacious wooden reading tables and comfortable chairs',
      'Organized subject-wise bookshelves and catalog index',
      'Digital learning resources and DIKSHA e-library kiosks',
      'Peaceful reading environment supervised by a full-time librarian',
    ],
    specs: {
      Collection: '12,500+ Print & Digital Titles',
      Seating: '70-Seat Reading Hall',
      Access: 'Open 8:45 AM – 4:30 PM',
    },
  },
  {
    id: 'playground',
    code: 'E',
    category: 'Campus & Wellness',
    title: 'Playground & Sports Facilities',
    tagline: 'Expansive Multi-Sport Fields & Athletics Track',
    image: playgroundImg,
    icon: Trophy,
    badgeColor: 'bg-orange-500',
    description:
      'A lush, full-sized school playground supporting football, cricket, volleyball, basketball, a running track, and complete outdoor sports equipment.',
    highlights: [
      'Expansive green multi-purpose playground in Chundi campus',
      'Dedicated football field and cricket practice pitches',
      'Marked volleyball and full-court basketball arenas',
      '200m athletic running track and long-jump pit',
      'Complete outdoor sports kits, nets, goalposts, and PET coaching',
    ],
    specs: {
      Area: '2.8 Acre Sports Ground',
      Disciplines: '10+ Track & Field Sports',
      Coaching: 'Dedicated Physical Directors',
    },
  },
  {
    id: 'school-equipment',
    code: 'F',
    category: 'Equipment & Assets',
    title: 'School Equipment',
    tagline: 'Desks, Projectors, Lab Gear, Printers & Sports Kits',
    image: equipmentImg,
    icon: Package,
    badgeColor: 'bg-[#0a2463]',
    description:
      'Complete real-campus equipment inventory including sturdy student desks and benches, ceiling projectors, laboratory instruments, computers & printers, teaching aids, and sports gear.',
    highlights: [
      'Ergonomic student desks and benches across all blocks',
      'HD ceiling projectors and interactive display units',
      'Precision scientific laboratory instruments and microscopes',
      'Desktop computers, multifunction laser printers, and scanners',
      'Globes, anatomical models, maps, and complete sports kits',
    ],
    specs: {
      Inventory: 'Verified Govt. Asset Register',
      Hardware: 'Projectors, Printers & PCs',
      Maintenance: 'Annual Calibration & Care',
    },
  },
  {
    id: 'water-sanitation',
    code: 'G',
    category: 'Campus & Wellness',
    title: 'Drinking Water & Sanitation',
    tagline: 'RO Purified Water & Spotless Hygienic Blocks',
    image: waterSanitationImg,
    icon: Droplets,
    badgeColor: 'bg-teal-600',
    description:
      'Multi-stage RO+UV water purification stations providing clean, safe drinking water alongside separate, well-ventilated, regularly sanitized washrooms.',
    highlights: [
      'Multi-tap stainless steel clean drinking water kiosks',
      'Commercial RO + UV water purification system with TDS monitoring',
      'Separate, well-marked girls, boys, and staff washroom blocks',
      'Clean, tiled, hygienic surroundings with regular housekeeping',
      'Accessible barrier-free sanitation units for all students',
    ],
    specs: {
      Water: '2,000 LPH RO + UV Plant',
      Hygiene: 'Swachh Vidyalaya Rated',
      Washrooms: 'Separate & Accessible Units',
    },
  },
  {
    id: 'school-campus',
    code: 'H',
    category: 'Campus & Wellness',
    title: 'School Campus',
    tagline: '5.5-Acre Eco-Friendly, Safe & Secure Environment',
    image: campusImg,
    icon: Trees,
    badgeColor: 'bg-green-600',
    description:
      'An eco-conscious, secure campus in Chundi featuring lush gardens, mature shade trees, a welcoming entrance archway, a paved morning assembly courtyard, and boundary safety.',
    highlights: [
      'Green campus environment with manicured gardens and rainwater harvesting',
      'Mature shade trees and student Eco-Club botanical park',
      'Welcoming gated school entrance with security supervision',
      'Spacious paved morning assembly area and cultural stage',
      'Safe fenced perimeter with CCTV monitoring',
    ],
    specs: {
      CampusSize: '5.5 Acres Eco-Campus',
      Security: 'CCTV + Boundary & Guards',
      Green: 'Solar & Herbal Garden',
    },
  },
];

const EQUIPMENT_HIGHLIGHTS = [
  { label: 'Desks & Benches', count: '480+ Sets', icon: Armchair, img: equipmentImg },
  { label: 'HD Projectors & IFPs', count: '28 Units', icon: Projector, img: smartClassroomImg },
  { label: 'Lab Instruments', count: '320+ Kits', icon: Microscope, img: scienceLabImg },
  { label: 'PCs & Printers', count: '60+ / 8 Units', icon: Printer, img: computerLabImg },
];

const CATEGORIES = [
  'All Facilities',
  'Learning Spaces',
  'STEM & Tech',
  'Equipment & Assets',
  'Campus & Wellness',
];

export default function Facilities() {
  const [selectedCategory, setSelectedCategory] = useState('All Facilities');
  const [activeFacility, setActiveFacility] = useState(null);

  const filteredFacilities =
    selectedCategory === 'All Facilities'
      ? FACILITIES
      : FACILITIES.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="facilities"
      className="py-16 lg:py-24 bg-white dark:bg-[#040d21] relative transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-sky-300 bg-sky-100 dark:bg-blue-900/50 px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              Infrastructure &amp; Facilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a2463] dark:text-white mt-3 leading-tight">
              Real Campus Infrastructure &amp;{' '}
              <span className="text-gradient-brand">School Equipment</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mt-3 text-base leading-relaxed">
              Explore every facility at AP Model School, Chundi — from smart classrooms
              and science labs to real classroom furniture, projectors, printers, and
              outdoor sports arenas.
            </p>
          </div>

          {/* Filter Tabs — Consistent Pill Radius */}
          <div
            role="tablist"
            aria-label="Filter Facilities"
            className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-[#0b1a3d] p-1.5 rounded-full border border-slate-200/70 dark:border-slate-800 self-start lg:self-end"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0a2463] dark:bg-blue-600 text-white shadow-md shadow-blue-900/20'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0a2463] dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/10'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Real Equipment Quick Photo Strip */}
        <div className="mb-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {EQUIPMENT_HIGHLIGHTS.map((eq) => {
            const EqIcon = eq.icon;
            return (
              <div
                key={eq.label}
                className="group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 h-28 sm:h-32 shadow-sm hover:shadow-lg transition-all"
              >
                <img
                  src={eq.img}
                  alt={eq.label}
                  className="w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#06163d]/90 via-[#06163d]/65 to-transparent p-4 flex items-center gap-3 text-white">
                  <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center shrink-0">
                    <EqIcon className="w-5 h-5 text-sky-300" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-orange-300 uppercase tracking-wider">
                      {eq.count}
                    </p>
                    <p className="text-sm font-extrabold truncate">{eq.label}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Facility Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFacilities.map((facility) => {
            const Icon = facility.icon;
            return (
              <article
                key={facility.id}
                className="facility-card-shadow group rounded-3xl bg-white dark:bg-[#091736] border border-slate-200/80 dark:border-slate-800 overflow-hidden flex flex-col justify-between"
              >
                {/* Image with Hover Zoom */}
                <div>
                  <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-slate-900">
                    <img
                      src={facility.image}
                      alt={facility.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06163d]/75 via-transparent to-transparent" />

                    {/* Top Pill */}
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-bold text-white shadow ${facility.badgeColor}`}
                      >
                        {facility.category}
                      </span>
                    </div>

                    {/* Icon Badge */}
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between text-white gap-2">
                      <span className="text-xs font-semibold text-sky-200 line-clamp-1">
                        {facility.tagline}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-white/95 text-[#0a2463] flex items-center justify-center shadow-lg shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5">
                    <h3 className="text-lg font-extrabold text-[#0a2463] dark:text-white group-hover:text-blue-700 dark:group-hover:text-sky-300 transition-colors">
                      {facility.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed line-clamp-3">
                      {facility.description}
                    </p>

                    {/* Top 2 Quick Bullets */}
                    <ul className="mt-4 space-y-1.5 border-t border-slate-100 dark:border-slate-800 pt-3">
                      {facility.highlights.slice(0, 2).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* View Details Button — Rounded-Full */}
                <div className="px-5 pb-5 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveFacility(facility)}
                    className="w-full inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full bg-sky-50 dark:bg-blue-950/70 hover:bg-[#0a2463] dark:hover:bg-blue-600 text-[#0a2463] dark:text-sky-200 hover:text-white font-bold text-sm border border-sky-200 dark:border-blue-800 hover:border-[#0a2463] transition-all cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Facility Details Modal */}
      {activeFacility && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="facility-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-up"
          onClick={() => setActiveFacility(null)}
        >
          <div
            className="bg-white dark:bg-[#091736] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 dark:border-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-80 overflow-hidden bg-slate-100 dark:bg-slate-900">
              <img
                src={activeFacility.image}
                alt={activeFacility.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06163d]/90 via-[#06163d]/25 to-transparent" />
              <button
                type="button"
                aria-label="Close facility details"
                onClick={() => setActiveFacility(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-5 left-6 right-6 text-white">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 ${activeFacility.badgeColor}`}
                >
                  Facility {activeFacility.code} &bull; {activeFacility.category}
                </span>
                <h3
                  id="facility-modal-title"
                  className="text-2xl sm:text-3xl font-extrabold"
                >
                  {activeFacility.title}
                </h3>
                <p className="text-sky-200 text-sm mt-1">{activeFacility.tagline}</p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                {activeFacility.description}
              </p>

              {/* Specifications Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {Object.entries(activeFacility.specs).map(([key, val]) => (
                  <div
                    key={key}
                    className="rounded-2xl bg-sky-50 dark:bg-slate-800/80 border border-sky-100 dark:border-slate-700 p-3.5"
                  >
                    <p className="text-[11px] uppercase tracking-wider font-bold text-blue-700 dark:text-sky-300">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </p>
                    <p className="text-sm font-extrabold text-[#0a2463] dark:text-white mt-0.5">
                      {val}
                    </p>
                  </div>
                ))}
              </div>

              {/* Full Feature Checklist */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-3 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Key Infrastructure Features
                </h4>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {activeFacility.highlights.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3 border border-slate-100 dark:border-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveFacility(null)}
                  className="h-10 px-5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold text-sm cursor-pointer"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => setActiveFacility(null)}
                  className="inline-flex items-center h-10 px-6 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-md shadow-orange-500/25"
                >
                  Schedule a Campus Visit
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
