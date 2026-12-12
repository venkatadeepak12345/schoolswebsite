import React, { useState } from 'react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';

import smartClassroomImg from '../assets/facility-smart-classroom.jpg';
import computerLabImg from '../assets/facility-computer-lab.jpg';
import scienceLabImg from '../assets/facility-science-lab.jpg';
import libraryImg from '../assets/facility-library.jpg';
import playgroundImg from '../assets/facility-playground.jpg';
import equipmentImg from '../assets/facility-equipment.jpg';
import culturalEventImg from '../assets/gallery-cultural-event.jpg';
import scienceExhibitionImg from '../assets/gallery-science-exhibition.jpg';
import heroCampusImg from '../assets/hero-campus.jpg';
import aboutImg from '../assets/about-students-teachers.jpg';
import Reveal from './Reveal';

const GALLERY_CATEGORIES = [
  'All',
  'Classrooms',
  'Computer Labs',
  'Science Labs',
  'School Equipment',
  'Library',
  'Sports',
  'Cultural Activities',
  'School Events',
];

const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Interactive Smart Classroom Session',
    category: 'Classrooms',
    image: smartClassroomImg,
    caption: 'Smart board & HD projector-assisted learning.',
    featured: true,
  },
  {
    id: 2,
    title: 'Students Coding in Computer Lab',
    category: 'Computer Labs',
    image: computerLabImg,
    caption: 'Hands-on computer programming & digital skills.',
  },
  {
    id: 3,
    title: 'Physics, Chemistry & Biology Labs',
    category: 'Science Labs',
    image: scienceLabImg,
    caption: 'Practical experiments with microscopes & lab kits.',
  },
  {
    id: 4,
    title: 'School Desks, Projectors & Lab Gear',
    category: 'School Equipment',
    image: equipmentImg,
    caption: 'Classroom benches, projectors, printer & sports kits.',
  },
  {
    id: 5,
    title: 'Peaceful Reading Hall & E-Library',
    category: 'Library',
    image: libraryImg,
    caption: 'Quiet reading space with 12,500+ curated books.',
  },
  {
    id: 6,
    title: 'Inter-House Football & Athletics Meet',
    category: 'Sports',
    image: playgroundImg,
    caption: 'Sports & running track on our 2.8-acre Chundi ground.',
    featured: true,
  },
  {
    id: 7,
    title: 'Annual Cultural Day Celebration',
    category: 'Cultural Activities',
    image: culturalEventImg,
    caption: 'Traditional folk performances & parent celebrations.',
  },
  {
    id: 8,
    title: 'District Science & Robotics Exhibition',
    category: 'School Events',
    image: scienceExhibitionImg,
    caption: 'Solar energy & robotics models by our STEM club.',
  },
  {
    id: 9,
    title: 'Green School Campus & Main Block',
    category: 'School Events',
    image: heroCampusImg,
    caption: 'Lush green walkways & assembly lawns at Chundi.',
  },
  {
    id: 10,
    title: 'Collaborative Classroom Mentorship',
    category: 'Classrooms',
    image: aboutImg,
    caption: 'Guided group mentoring with senior faculty.',
  },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? visibleItems.length - 1 : prev - 1));
  };

  const showNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === visibleItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="gallery"
      className="py-16 lg:py-24 bg-white dark:bg-[#040d21] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-sky-300 bg-sky-100 dark:bg-blue-900/50 px-3.5 py-1.5 rounded-full">
              <Camera className="w-3.5 h-3.5 text-orange-500" />
              Campus Photo Gallery
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a2463] dark:text-white mt-3">
              Life &amp; Learning at{' '}
              <span className="text-gradient-brand">AP Model School, Chundi</span>
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md">
            Click any real campus photograph to open the full-screen lightbox preview
            across classrooms, labs, equipment, sports, and school events.
          </p>
        </Reveal>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-8">
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#0a2463] dark:bg-blue-600 text-white shadow-md shadow-blue-900/20'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-slate-700 hover:text-blue-700 dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Grid with Clean Bottom Padding */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openLightbox(visibleItems.indexOf(item))}
              className="group relative rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-900 text-left shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer h-80 border border-slate-200/70 dark:border-slate-800"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Rich Bottom Gradient Overlay for High Legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#06163d]/95 via-[#06163d]/35 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 text-[#0a2463] flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all shadow-lg">
                <ZoomIn className="w-5 h-5" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-orange-500 text-white mb-2 shadow-sm">
                  {item.category}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-sky-200 mt-1 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && visibleItems[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image Lightbox Preview"
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={closeLightbox}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {visibleItems.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={showPrev}
                className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={showNext}
                className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl w-full bg-[#06163d] rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={visibleItems[lightboxIndex].image}
              alt={visibleItems[lightboxIndex].title}
              className="w-full max-h-[70vh] object-contain bg-black"
            />
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
                  {visibleItems[lightboxIndex].category}
                </span>
                <h3 className="text-lg font-bold mt-0.5">
                  {visibleItems[lightboxIndex].title}
                </h3>
                <p className="text-sm text-sky-200 mt-0.5">
                  {visibleItems[lightboxIndex].caption}
                </p>
              </div>
              <span className="text-xs font-semibold text-sky-300 shrink-0">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
