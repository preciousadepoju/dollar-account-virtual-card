
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background-light dark:bg-background-dark">
      {/* Brand Side (Desktop) */}
      <div className="hidden lg:flex lg:w-[45%] bg-primary flex-col justify-between p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold mb-6 uppercase tracking-widest">
              <span className="material-symbols-outlined text-sm">verified_user</span>
              Bank-Grade Security 
            </div>
            <h1 className="text-5xl font-black leading-[1.1] mb-6">Welcome Back.</h1>
            <p className="text-lg text-white/80 leading-relaxed">
              Securely access your USD business account and manage your global wealth with confidence.
            </p>
          </div>
        </div>

        <div className="relative z-10 pt-12 border-t border-white/10 flex flex-wrap gap-8 opacity-50 grayscale">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em]">Forbes</div>
          <div className="text-[10px] font-bold uppercase tracking-[0.2em]">TechCrunch</div>
          <div className="text-[10px] font-bold uppercase tracking-[0.2em]">Bloomberg</div>
        </div>
      </div>

      {/* Form Side */}
      <div className="w-full lg:w-[55%] flex flex-col items-center justify-center p-8 sm:p-12 lg:p-20">
        <div className="w-full max-w-[440px]">
          <div className="mb-10">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white leading-tight mb-2">Log in to your account</h2>
            <p className="text-gray-500 dark:text-gray-400 font-medium">Enter your credentials to manage your USD funds.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-gray-300 mb-2">Work Email</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">mail</span>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none placeholder:text-gray-400" 
                  placeholder="name@company.com" 
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-bold text-slate-700 dark:text-gray-300">Password</label>
                <a href="#" className="text-xs font-bold text-primary hover:underline">Forgot password?</a>
              </div>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">lock</span>
                <input 
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-4 rounded-xl border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none placeholder:text-gray-400" 
                  placeholder="••••••••••••" 
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 py-2">
              <input type="checkbox" id="remember" className="size-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer" />
              <label htmlFor="remember" className="text-sm text-gray-500 dark:text-gray-400 font-medium">Stay signed in for 30 days</label>
            </div>

            <button 
              type="submit"
              className="w-full bg-primary hover:bg-slate-800 text-white font-black py-4 rounded-xl transition-all duration-300 shadow-xl shadow-primary/20 flex items-center justify-center gap-2 group mt-4"
            >
              Sign In to Account
              <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>

            <p className="text-sm text-center text-gray-500 dark:text-gray-400 mt-8">
              New to NeoVault? <Link to="/signup" className="text-primary font-black hover:underline ml-1">Create an account</Link>
            </p>
          </form>

          {/* Security Badge */}
          <div className="mt-12 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 flex items-center justify-center gap-3">
            <span className="material-symbols-outlined text-success">verified_user</span>
            <span className="text-[11px] font-black uppercase tracking-widest text-gray-500">Bank-grade 256-bit AES Encryption</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
