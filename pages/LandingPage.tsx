
import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-background-dark">
      {/* Nav */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <span className="material-symbols-outlined">payments</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight">NeoVault</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Features</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Security</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Pricing</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-bold text-gray-600 dark:text-gray-400">Log In</Link>
            <Link to="/signup" className="px-5 py-2.5 bg-primary text-white text-sm font-bold rounded-lg shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
              Open Account
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6">
              <span className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider w-fit">
                Trusted in 12 African Markets
              </span>
              <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight">
                Global Banking for Africa’s <span className="text-primary">Ambition.</span>
              </h1>
              <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed max-w-xl">
                Open a premium USD account in minutes. Pay globally, receive freelancer payouts, and hold wealth in a stable currency. Built for the modern African digital economy.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/signup" className="px-8 py-4 bg-primary text-white text-lg font-bold rounded-xl shadow-xl shadow-primary/20 hover:scale-105 transition-transform text-center">
                Get Started Now
              </Link>
              <div className="flex items-center gap-3 px-4">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://picsum.photos/32/32?random=${i}`} className="size-8 rounded-full border-2 border-white dark:border-background-dark" alt="User avatar" />
                  ))}
                </div>
                <p className="text-sm font-medium">Joined by 10k+ freelancers</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 w-full aspect-[4/3] bg-slate-100 dark:bg-slate-800 rounded-2xl shadow-2xl border border-white/20 overflow-hidden transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
              <img src="https://picsum.photos/800/600?nature" className="w-full h-full object-cover" alt="App interface mockup" />
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 border-y border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-8">Trusted by global institutions</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 grayscale contrast-125">
            <span className="text-xl font-black">VISA</span>
            <span className="text-xl font-black">STRIPE</span>
            <span className="text-xl font-black">SEC</span>
            <span className="text-xl font-black">AWS</span>
            <span className="text-xl font-black">FLUTTERWAVE</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <h2 className="text-4xl font-black tracking-tight mb-4">Financial toolkit for the modern worker</h2>
            <p className="text-lg text-gray-500 dark:text-gray-400">Everything you need to manage international payments without the complexity of traditional banking.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Virtual Cards', icon: 'credit_card', text: 'Spend globally on SaaS, ads, and tools with high limits and instant issuance. Accepted everywhere Visa is.' },
              { title: 'USD Wallets', icon: 'account_balance_wallet', text: 'Receive payments from Upwork, Deel, and clients directly into your personal USD account.' },
              { title: 'Seamless Transfers', icon: 'swap_horiz', text: 'Move money between currencies at competitive real-time rates with zero hidden fees.' },
            ].map((f, i) => (
              <div key={i} className="p-8 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-primary/50 transition-colors bg-white dark:bg-gray-900 shadow-sm group">
                <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                  <span className="material-symbols-outlined">{f.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-6">
              <div className="size-6 bg-primary rounded flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-sm">payments</span>
              </div>
              <h2 className="text-lg font-bold">NeoVault</h2>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Global banking solutions for Africa’s digital economy. All deposits are FDIC insured via our US partner bank.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Product</h4>
              <ul className="space-y-4 text-xs font-medium">
                <li><a href="#" className="hover:text-primary">USD Accounts</a></li>
                <li><a href="#" className="hover:text-primary">Virtual Cards</a></li>
                <li><a href="#" className="hover:text-primary">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Company</h4>
              <ul className="space-y-4 text-xs font-medium">
                <li><a href="#" className="hover:text-primary">About Us</a></li>
                <li><a href="#" className="hover:text-primary">Security</a></li>
                <li><a href="#" className="hover:text-primary">Careers</a></li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Legal</h4>
              <ul className="space-y-4 text-xs font-medium">
                <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gray-200 dark:border-gray-800 flex justify-between items-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">
          <span>© 2024 NeoVault Banking Solutions</span>
          <div className="flex gap-4">
            <span>English (US)</span>
            <span>Lagos, NG</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
