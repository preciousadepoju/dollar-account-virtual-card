
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SignUpPage: React.FC = () => {
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background-light dark:bg-background-dark">
      {/* Brand Side */}
      <div className="hidden lg:flex lg:w-[45%] bg-primary flex-col justify-between p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="signup-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#signup-grid)" />
          </svg>
        </div>
        
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-3 mb-16">
            <div className="size-10 bg-white rounded-lg flex items-center justify-center text-primary">
              <span className="material-symbols-outlined font-bold">payments</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight">NeoVault</h2>
          </Link>
          <div className="max-w-md">
            <h1 className="text-5xl font-black leading-[1.1] mb-6">Global banking for Africa’s brightest.</h1>
            <p className="text-lg text-white/80 leading-relaxed">
              Open a premium USD account in minutes. No paperwork, no hidden fees. Join 10,000+ businesses scaling globally.
            </p>
          </div>
        </div>

        {/* Floating Mockup */}
        <div className="relative z-10 mt-12 transform -rotate-2">
          <div className="glass-card rounded-2xl p-6 shadow-2xl">
            <div className="flex justify-between items-start mb-10">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-black tracking-widest opacity-60 mb-1">Virtual Card</span>
                <span className="text-lg font-mono tracking-widest">**** **** **** 8824</span>
              </div>
              <span className="material-symbols-outlined text-3xl opacity-60">contactless</span>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <span className="text-[10px] font-black uppercase opacity-60 block">Card Holder</span>
                <span className="text-sm font-bold uppercase tracking-widest">Tunde Balogun</span>
              </div>
              <div className="flex -space-x-2">
                <div className="size-8 rounded-full bg-orange-400/60" />
                <div className="size-8 rounded-full bg-red-400/60" />
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 pt-12 border-t border-white/10 flex flex-wrap gap-8 opacity-40">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em]">Forbes</div>
          <div className="text-[10px] font-bold uppercase tracking-[0.2em]">Bloomberg</div>
          <div className="text-[10px] font-bold uppercase tracking-[0.2em]">TechCrunch</div>
        </div>
      </div>

      {/* Form Side */}
      <div className="w-full lg:w-[55%] flex flex-col items-center justify-center p-8 sm:p-12 lg:p-20">
        <div className="w-full max-w-[480px]">
          <div className="mb-10">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white leading-tight mb-2">Create your account</h2>
            <p className="text-gray-500 dark:text-gray-400 font-medium">Secure your financial future with Africa’s most trusted USD account.</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-gray-300 mb-2">Full Name</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">person</span>
                <input required type="text" className="w-full pl-12 pr-4 py-4 rounded-xl border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" placeholder="Enter your legal full name" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-gray-300 mb-2">Work Email</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">mail</span>
                <input required type="email" className="w-full pl-12 pr-4 py-4 rounded-xl border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" placeholder="name@company.com" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-gray-300 mb-2">Create Password</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">lock</span>
                <input required type="password" className="w-full pl-12 pr-12 py-4 rounded-xl border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" placeholder="••••••••••••" />
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex gap-1.5 h-1.5 w-full">
                  <div className="h-full flex-1 rounded-full bg-success" />
                  <div className="h-full flex-1 rounded-full bg-success" />
                  <div className="h-full flex-1 rounded-full bg-gray-200 dark:bg-gray-700" />
                  <div className="h-full flex-1 rounded-full bg-gray-200 dark:bg-gray-700" />
                </div>
                <p className="text-[11px] font-bold text-gray-400 flex items-center gap-1 uppercase tracking-widest">
                  <span className="material-symbols-outlined text-xs text-success">check_circle</span>
                  Good password. Add symbols for better security.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-2">
              <input type="checkbox" id="terms" required className="mt-1 size-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer" />
              <label htmlFor="terms" className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                I agree to the <a href="#" className="text-primary font-black underline underline-offset-4">Terms of Service</a> and <a href="#" className="text-primary font-black underline underline-offset-4">Privacy Policy</a>.
              </label>
            </div>

            <button type="submit" className="w-full bg-primary hover:bg-slate-800 text-white font-black py-4 rounded-xl transition-all duration-300 shadow-xl shadow-primary/20 flex items-center justify-center gap-2 group">
              Create Account
              <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>

            <p className="text-sm text-center text-gray-500 dark:text-gray-400 mt-8">
              Already have an account? <Link to="/login" className="text-primary font-black hover:underline ml-1">Log in</Link>
            </p>
          </form>

          <div className="mt-12 p-5 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 flex items-center gap-4">
            <div className="size-12 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-primary shadow-sm shrink-0">
              <span className="material-symbols-outlined">support_agent</span>
            </div>
            <div>
              <p className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest mb-1">Need help getting started?</p>
              <p className="text-[11px] font-medium text-gray-400">Our support team is available 24/7 for you.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
