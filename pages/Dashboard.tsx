
import React from 'react';
import { MOCK_USER, MOCK_TRANSACTIONS } from '../constants';
import { TransactionStatus } from '../types';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Hero Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none transform group-hover:scale-110 transition-transform duration-700">
            <span className="material-symbols-outlined text-8xl text-primary">account_balance_wallet</span>
          </div>
          
          <div className="relative z-10">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">Total USD Balance</p>
            <h1 className="text-5xl lg:text-6xl font-black tracking-tight text-primary dark:text-white leading-none">
              ${MOCK_USER.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </h1>
            <div className="mt-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-success text-sm font-bold">trending_up</span>
              <span className="text-success text-sm font-bold">+2.4% this week</span>
            </div>
          </div>

          <div className="mt-10 pt-10 border-t border-gray-100 dark:border-gray-800 flex flex-wrap gap-8 relative z-10">
            <div>
              <p className="text-[10px] uppercase font-black text-gray-400 tracking-[0.2em] mb-1">Account Number</p>
              <div className="flex items-center gap-2">
                <code className="text-sm font-mono font-medium text-gray-600 dark:text-gray-300">{MOCK_USER.accountNumber}</code>
                <button className="text-primary hover:bg-primary/10 p-1 rounded transition-colors">
                  <span className="material-symbols-outlined text-sm">content_copy</span>
                </button>
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase font-black text-gray-400 tracking-[0.2em] mb-1">Routing Number</p>
              <p className="text-sm font-mono font-medium text-gray-600 dark:text-gray-300">{MOCK_USER.routingNumber}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-black text-gray-400 tracking-[0.2em] mb-1">Account Type</p>
              <p className="text-sm font-bold text-slate-700 dark:text-gray-300 flex items-center gap-1">
                Business USD <span className="material-symbols-outlined text-[14px]">lock</span>
              </p>
            </div>
          </div>
        </div>

        {/* mini chart card */}
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-black text-sm uppercase tracking-widest text-gray-400 mb-6">Balance Trends</h3>
            <div className="h-24 w-full flex items-end">
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 40">
                <path d="M0,35 C10,32 20,38 30,30 C40,22 50,25 60,15 C70,5 80,12 100,2" fill="transparent" stroke="#2b395a" strokeWidth="2.5" />
                <path d="M0,35 C10,32 20,38 30,30 C40,22 50,25 60,15 C70,5 80,12 100,2 V40 H0 Z" fill="rgba(43, 57, 90, 0.05)" />
              </svg>
            </div>
          </div>
          <div className="space-y-3 mt-6">
            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Live Rates</p>
            <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-800/50 p-3 rounded-xl border border-gray-100 dark:border-gray-800">
              <span className="text-sm font-bold">1 USD</span>
              <span className="material-symbols-outlined text-gray-400 text-sm">swap_horiz</span>
              <span className="text-sm font-bold">1,485.50 NGN</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-4">
        {[
          { label: 'Fund USD', icon: 'add_circle', primary: true },
          { label: 'Withdraw', icon: 'north_east', primary: false },
          { label: 'Create Card', icon: 'add_card', primary: false },
        ].map((action, i) => (
          <button 
            key={i}
            className={`
              flex-1 min-w-[140px] flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-black text-sm transition-all hover:-translate-y-0.5
              ${action.primary 
                ? 'bg-primary text-white shadow-xl shadow-primary/20' 
                : 'bg-white dark:bg-gray-800 text-primary dark:text-white border border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 shadow-sm'}
            `}
          >
            <span className="material-symbols-outlined text-xl">{action.icon}</span>
            {action.label}
          </button>
        ))}
        <button className="p-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl text-gray-400 hover:text-primary transition-all shadow-sm">
          <span className="material-symbols-outlined">more_horiz</span>
        </button>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm overflow-hidden">
        <div className="p-6 lg:p-8 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-white dark:bg-gray-900 sticky top-0 z-10">
          <h2 className="font-black text-lg tracking-tight">Recent Activity</h2>
          <button className="text-sm font-bold text-primary hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap">
            <thead className="bg-gray-50 dark:bg-gray-800/50 text-[10px] uppercase font-black tracking-[0.2em] text-gray-400">
              <tr>
                <th className="px-8 py-4">Merchant / Beneficiary</th>
                <th className="px-8 py-4">Category</th>
                <th className="px-8 py-4">Date</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {MOCK_TRANSACTIONS.map((tx) => (
                <tr key={tx.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors group cursor-pointer">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className={`size-10 rounded-full flex items-center justify-center font-bold text-xs shadow-sm
                        ${tx.amount > 0 ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary'}
                      `}>
                        <span className="material-symbols-outlined">{tx.icon}</span>
                      </div>
                      <span className="font-bold text-sm text-slate-800 dark:text-gray-100">{tx.merchant}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-xs font-medium text-gray-400 italic">{tx.category}</span>
                  </td>
                  <td className="px-8 py-5 text-xs text-gray-500 font-medium">{tx.date}</td>
                  <td className="px-8 py-5">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest
                      ${tx.status === TransactionStatus.SUCCESS ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}
                    `}>
                      {tx.status}
                    </span>
                  </td>
                  <td className={`px-8 py-5 text-right font-black text-sm
                    ${tx.amount > 0 ? 'text-success' : 'text-slate-800 dark:text-gray-100'}
                  `}>
                    {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
