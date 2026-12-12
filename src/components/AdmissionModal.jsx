import React, { useState } from 'react';
import { X, GraduationCap, CheckCircle2, Send } from 'lucide-react';

export default function AdmissionModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    studentName: '',
    parentName: '',
    grade: 'Class VI',
    phone: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.studentName.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setForm({
      studentName: '',
      parentName: '',
      grade: 'Class VI',
      phone: '',
      notes: '',
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admission-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-up"
      onClick={resetAndClose}
    >
      <div
        className="bg-white dark:bg-[#091736] rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-navy-gradient p-6 text-white flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-sky-200" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-orange-300">
                AP Model School, Chundi &bull; 2026–27
              </span>
              <h3 id="admission-modal-title" className="text-xl font-extrabold">
                Admission &amp; Enquiry Form
              </h3>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={resetAndClose}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-300 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h4 className="text-xl font-extrabold text-[#0a2463] dark:text-white">
                Enquiry Registered Successfully!
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-sm mx-auto">
                Thank you for contacting AP Model School, Chundi. Our admissions desk
                will call you within 24 hours with entrance dates and campus tour slots.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="h-10 px-7 rounded-full bg-[#0a2463] dark:bg-blue-600 text-white font-bold text-sm cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Student Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.studentName}
                  onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                  placeholder="e.g., K. Sai Karthik"
                  className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-[#0d1f47] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/40 outline-none text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                    Parent / Guardian
                  </label>
                  <input
                    type="text"
                    value={form.parentName}
                    onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                    placeholder="Guardian name"
                    className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-[#0d1f47] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/40 outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                    Class Applying For
                  </label>
                  <select
                    value={form.grade}
                    onChange={(e) => setForm({ ...form, grade: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-[#0d1f47] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/40 outline-none text-sm"
                  >
                    <option>Class VI (Entrance Test)</option>
                    <option>Class VII – VIII (Lateral)</option>
                    <option>Class IX – X (SSC)</option>
                    <option>Junior Inter (MPC / BiPC / CEC / MEC)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Parent Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 70329 XXXXX"
                  className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-[#0d1f47] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/40 outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Additional Notes
                </label>
                <textarea
                  rows="2"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Questions on scholarships, labs, or campus tour..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-[#0d1f47] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/40 outline-none text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-sm shadow-lg shadow-orange-500/25 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Admission Enquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
