import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Building,
  ExternalLink,
} from 'lucide-react';

const MAP_EMBED_URL =
  'https://www.google.com/maps?q=AP%20Model%20School%20Chundi%20Valetivaripalem%20SPSR%20Nellore%20Andhra%20Pradesh%20523116&output=embed';
const MAP_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=AP+Model+School+Chundi+Valetivaripalem+Andhra+Pradesh+523116';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Admission Enquiry (Class VI / Inter)',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setSubmitted(true);
    setFormData({
      name: '',
      phone: '',
      email: '',
      subject: 'Admission Enquiry (Class VI / Inter)',
      message: '',
    });
  };

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 bg-white dark:bg-[#040d21] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-sky-300 bg-sky-100 dark:bg-blue-900/50 px-3.5 py-1.5 rounded-full">
            Contact &amp; Directions
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a2463] dark:text-white mt-3">
            Visit AP Model School &amp; Junior College,{' '}
            <span className="text-gradient-brand">Chundi</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mt-3 text-base">
            Have questions about admissions, scholarships, or campus infrastructure? Our
            school administration office in Chundi is happy to assist you.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Info Cards + Exact School Map */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-slate-50 dark:bg-[#091736] rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#0a2463] dark:text-white">
                    School Address
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    AP Model School &amp; Junior College, Chundi village, Valetivaripalem
                    Mandal, SPSR Nellore district, Andhra Pradesh 523116
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#0a2463] dark:text-white">
                    Phone Numbers
                  </h3>
                  <div className="text-sm text-slate-600 dark:text-slate-300 mt-1 space-y-1">
                    <div>
                      <a
                        href="tel:+917032996518"
                        className="font-semibold hover:text-blue-700 dark:hover:text-sky-300 underline decoration-blue-300/60 underline-offset-2"
                      >
                        +91 70329 96518
                      </a>
                    </div>
                    <div>
                      <a
                        href="tel:+919440929729"
                        className="font-semibold hover:text-blue-700 dark:hover:text-sky-300 underline decoration-blue-300/60 underline-offset-2"
                      >
                        +91 94409 29729
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-300 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#0a2463] dark:text-white">
                    Email &amp; UDISE
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    apmschundi@gmail.com <br />
                    UDISE Code: 28185100706
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-sky-100 dark:bg-sky-900/50 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#0a2463] dark:text-white">
                    School Working Hours
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Monday – Saturday: 8:45 AM – 4:00 PM <br />
                    Parent Visiting Hours: 10:30 AM – 1:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Google Maps Location Embed for AP Model School Chundi */}
            <div
              id="school-map"
              className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md bg-slate-100 dark:bg-slate-900"
            >
              <div className="bg-[#0a2463] dark:bg-[#07132b] text-white px-4 py-3 flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Building className="w-4 h-4 text-sky-300 shrink-0" />
                  <span>AP Model School, Chundi Campus Map</span>
                </span>
                <a
                  href={MAP_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-orange-300 hover:text-orange-200 font-bold whitespace-nowrap"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <iframe
                title="AP Model School Chundi Exact Google Map Location"
                src={MAP_EMBED_URL}
                className="w-full h-64 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 bg-slate-50 dark:bg-[#091736] rounded-3xl p-6 sm:p-9 border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <h3 className="text-2xl font-extrabold text-[#0a2463] dark:text-white">
              Send an Enquiry or Feedback
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 mb-6">
              Fill out the form below and our Chundi school office will respond within 1
              working day.
            </p>

            {submitted && (
              <div className="mb-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 p-4 flex items-start gap-3 text-emerald-800 dark:text-emerald-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <strong className="block font-bold">
                    Thank you! Your message has been received.
                  </strong>
                  <span>
                    Our AP Model School, Chundi office will contact you shortly.
                  </span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Enter student or parent name"
                    className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-[#0d1f47] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/40 outline-none text-sm transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+91 70329 XXXXX"
                    className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-[#0d1f47] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/40 outline-none text-sm transition-all"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="parent@example.com"
                    className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-[#0d1f47] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/40 outline-none text-sm transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Enquiry Category
                  </label>
                  <select
                    id="contact-subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-[#0d1f47] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/40 outline-none text-sm transition-all"
                  >
                    <option>Admission Enquiry (Class VI / Inter)</option>
                    <option>Campus &amp; Infrastructure Tour</option>
                    <option>Transfer Certificate / Records</option>
                    <option>Scholarship &amp; Mid-Day Meal</option>
                    <option>General Feedback</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows="4"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Write your query regarding admissions, hostel/facilities, or school timings..."
                  className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-[#0d1f47] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/40 outline-none text-sm transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-gradient-to-r from-[#0a2463] to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold text-sm shadow-lg shadow-blue-900/20 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Enquiry</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
