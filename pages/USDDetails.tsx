
import React from 'react';
import { MOCK_USER } from '../constants';

const USDDetails: React.FC = () => {
  const detailRows = [
    { label: 'Beneficiary Name', value: 'ADEKUNLE GOLD BUSINESS VENTURES', mono: false },
    { label: 'Bank Name', value: 'Evolve Bank & Trust', mono: false },
    { label: 'Account Number', value: '4092 1108 5562 001', mono: true, highlight: true },
    { label: 'Routing (ACH)', value: '084311029', mono: true, half: true },
    { label: 'Routing (Wire)', value: '084311029', mono: true, half: true },
    { label: 'Bank Address', value: '6070 Poplar Ave, Suite 200, Memphis, TN 38119, USA', mono: false, multiLine: true },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-4xl font-black tracking-tight">USD Details</h2>
            <span className="px-2.5 py-1 rounded-full bg-success/10 text-success text-[10px] font-black flex items-center gap-1 uppercase tracking-widest">
              <span className="size-1.5 rounded-full bg-success animate-pulse" />
              Active
            </span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 font-medium italic">FDIC Insured via Evolve Bank & Trust • No monthly fees</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-sm font-black rounded-xl shadow-sm flex items-center gap-2 hover:bg-gray-50 transition-all">
            <span className="material-symbols-outlined text-lg">download</span>
            Statement
          </button>
          <button className="px-5 py-2.5 bg-primary text-white text-sm font-black rounded-xl shadow-xl shadow-primary/20 flex items-center gap-2 hover:opacity-90 transition-all">
            <span className="material-symbols-outlined text-lg">share</span>
            Share
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
              <h3 className="font-black text-gray-800 dark:text-white uppercase tracking-widest text-sm">Banking Details</h3>
              <span className="material-symbols-outlined text-primary/40">verified_user</span>
            </div>
            <div className="grid grid-cols-2">
              {detailRows.map((row, i) => (
                <div 
                  key={i} 
                  className={`
                    p-6 flex flex-col justify-between group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors border-b border-gray-50 dark:border-gray-800
                    ${row.half ? 'col-span-1' : 'col-span-2'}
                    ${row.half && i % 2 === 1 ? 'border-r border-gray-50 dark:border-gray-800' : ''}
                  `}
                >
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{row.label}</p>
                    <p className={`
                      text-base font-bold dark:text-white leading-tight
                      ${row.mono ? 'font-mono' : ''}
                      ${row.highlight ? 'text-xl text-primary dark:text-white' : ''}
                    `}>
                      {row.value}
                    </p>
                  </div>
                  <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="text-primary hover:bg-primary/10 p-1.5 rounded-lg transition-all">
                      <span className="material-symbols-outlined text-lg">content_copy</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary/5 dark:bg-primary/20 border border-primary/10 rounded-2xl p-6 lg:p-8">
            <h4 className="font-black text-primary dark:text-white mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined">info</span>
              How to use these details
            </h4>
            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <h5 className="text-sm font-black text-primary mb-2 uppercase tracking-widest">For US Platforms</h5>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-medium">
                  Use ACH details for Upwork, Deel, PayPal, or Stripe. Payments typically arrive in 1-2 business days.
                </p>
              </div>
              <div>
                <h5 className="text-sm font-black text-primary mb-2 uppercase tracking-widest">International Wires</h5>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-medium">
                  Use Wire routing for direct international transfers. Intermediary fees may apply depending on your region.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Cards */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20 rounded-2xl p-6">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 mb-4">
              <span className="material-symbols-outlined text-xl">gavel</span>
              <h3 className="font-black text-xs uppercase tracking-[0.2em]">Compliance Notice</h3>
            </div>
            <ul className="space-y-4">
              {[
                'Transactions from crypto exchanges are prohibited.',
                'Only receive funds in your registered legal name.',
                'Wires from sanctioned countries will be rejected.',
              ].map((note, i) => (
                <li key={i} className="flex gap-3 text-xs font-bold text-amber-800/80 dark:text-amber-300/80 leading-relaxed">
                  <span className="text-amber-500">•</span>
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-8 text-center shadow-sm">
            <div className="size-16 bg-success/10 rounded-full flex items-center justify-center text-success mx-auto mb-6">
              <span className="material-symbols-outlined text-4xl">shield_with_heart</span>
            </div>
            <h3 className="font-black text-sm mb-2">Bank-Grade Security</h3>
            <p className="text-[11px] font-bold text-gray-400 uppercase leading-relaxed tracking-widest px-4">
              Protected by 256-bit AES encryption & FDIC insurance up to $250,000.
            </p>
          </div>

          <div className="bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="font-black text-lg mb-2 leading-tight">Need a Physical Card?</h3>
              <p className="text-sm text-gray-400 font-medium mb-6 leading-relaxed">Spend your USD balance anywhere in the physical world with our Visa Platinum.</p>
              <button className="w-full bg-white text-slate-900 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-gray-100 transition-all shadow-xl">
                Order Now
              </button>
            </div>
            <div className="absolute -right-6 -bottom-6 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <span className="material-symbols-outlined text-[120px]">credit_card</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default USDDetails;
