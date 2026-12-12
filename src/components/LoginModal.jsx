import React, { useState } from 'react';
import {
  X,
  LogIn,
  GraduationCap,
  Users,
  BookOpenCheck,
  Eye,
  EyeOff,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

const ROLES = [
  { id: 'student', label: 'Student', icon: GraduationCap, idLabel: 'Student Roll / Admission No.', placeholder: 'e.g., APMS-2026-0412' },
  { id: 'parent', label: 'Parent', icon: Users, idLabel: 'Registered Mobile Number', placeholder: 'e.g., +91 94409 XXXXX' },
  { id: 'teacher', label: 'Teacher / Staff', icon: BookOpenCheck, idLabel: 'Employee / Treasury ID', placeholder: 'e.g., EMP-CHUNDI-108' },
];

export default function LoginModal({ isOpen, onClose }) {
  const [role, setRole] = useState('student');
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  if (!isOpen) return null;

  const activeRole = ROLES.find((r) => r.id === role) || ROLES[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userId.trim() || !password.trim()) return;
    setLoggedIn(true);
  };

  const resetAndClose = () => {
    setLoggedIn(false);
    setUserId('');
    setPassword('');
    setShowPassword(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-up"
      onClick={resetAndClose}
    >
      <div
        className="bg-white dark:bg-[#091736] rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-navy-gradient p-6 text-white flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center">
              <LogIn className="w-5 h-5 text-sky-200" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-orange-300">
                AP Model School, Chundi
              </span>
              <h3 id="login-modal-title" className="text-xl font-extrabold">
                School Portal Login
              </h3>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close login modal"
            onClick={resetAndClose}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {loggedIn ? (
            <div className="text-center py-5 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-300 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h4 className="text-xl font-extrabold text-[#0a2463] dark:text-white">
                Welcome to the {activeRole.label} Portal!
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Signed in as <strong className="text-[#0a2463] dark:text-sky-300">{userId}</strong>.
                Access attendance records, digital study materials, exam timetables, and
                progress reports.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="h-10 px-7 rounded-full bg-[#0a2463] dark:bg-blue-600 text-white font-bold text-sm cursor-pointer"
              >
                Continue to Campus Site
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Role Tabs */}
              <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700">
                {ROLES.map((item) => {
                  const Icon = item.icon;
                  const active = role === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setRole(item.id)}
                      className={`inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#0a2463] dark:bg-blue-600 text-white shadow'
                          : 'text-slate-600 dark:text-slate-300 hover:text-[#0a2463] dark:hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    {activeRole.idLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    placeholder={activeRole.placeholder}
                    className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-[#0d1f47] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/40 outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter portal password"
                      className="w-full pl-4 pr-11 py-2.5 rounded-2xl bg-white dark:bg-[#0d1f47] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/40 outline-none text-sm"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span>Keep me signed in</span>
                  </label>
                  <span className="text-blue-700 dark:text-sky-300 font-semibold">
                    UDISE: 28185100706
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-gradient-to-r from-[#0a2463] to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold text-sm shadow-lg shadow-blue-900/25 transition-all cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In to {activeRole.label} Portal</span>
                </button>
              </form>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Secured AP Model School Chundi Campus Portal</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
