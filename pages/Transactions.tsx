
import React, { useState } from 'react';
import { MOCK_TRANSACTIONS } from '../constants';
import { TransactionStatus } from '../types';

const Transactions: React.FC = () => {
  const [filter, setFilter] = useState('All');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h2 className="text-4xl font-black tracking-tight mb-2">Transaction History</h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Monitor your USD inflows and business expenses across all accounts.</p>
        </div>
        <button className="px-6 py-3 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-sm font-black rounded-xl shadow-sm flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
          <span className="material-symbols-outlined text-lg">download</span>
          Export CSV
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Inflow', value: '$45,230.00', change: '+12%', icon: 'north_east', color: 'text-success' },
          { label: 'Total Outflow', value: '$12,450.00', change: '+5%', icon: 'south_west', color: 'text-rose-500' },
          { label: 'Net Balance', value: '$32,780.00', change: 'Current profit', icon: 'account_balance', color: 'text-primary' },
        ].map((s, i) => (
          <div key={i} className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-black uppercase tracking-widest text-gray-400">{s.label}</p>
              <span className={`material-symbols-outlined ${s.color}`}>{s.icon}</span>
            </div>
            <p className="text-2xl font-black dark:text-white mb-2">{s.value}</p>
            <p className={`text-[11px] font-bold ${s.color} flex items-center gap-1 uppercase tracking-widest`}>
              <span className="material-symbols-outlined text-[14px]">trending_up</span> {s.change}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm overflow-hidden">
        <div className="border-b border-gray-100 dark:border-gray-800 px-6 overflow-x-auto">
          <div className="flex gap-8 whitespace-nowrap">
            {['All Transactions', 'Inflow', 'Outflow', 'Pending'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setFilter(tab)}
                className={`py-5 text-sm font-black tracking-tight border-b-2 transition-all ${filter === tab ? 'border-primary text-primary dark:text-white' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        
        <div className="p-6 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <button className="p-2.5 bg-gray-50 dark:bg-gray-800 text-gray-400 hover:text-primary rounded-xl transition-all">
              <span className="material-symbols-outlined text-xl">calendar_today</span>
            </button>
            <button className="p-2.5 bg-gray-50 dark:bg-gray-800 text-gray-400 hover:text-primary rounded-xl transition-all">
              <span className="material-symbols-outlined text-xl">filter_list</span>
            </button>
            <div className="h-8 w-px bg-gray-100 dark:bg-gray-800 mx-2" />
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">search</span>
              <input 
                type="text" 
                placeholder="Search by description..." 
                className="pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border-none rounded-xl text-sm w-64 focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </div>
          <select className="bg-gray-50 dark:bg-gray-800 border-none rounded-xl text-sm font-bold text-gray-600 dark:text-gray-300 py-2.5 pl-4 pr-10 focus:ring-2 focus:ring-primary/20">
            <option>Last 30 Days</option>
            <option>Last 90 Days</option>
            <option>Custom Range</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap">
            <thead className="bg-gray-50 dark:bg-gray-800/50 text-[10px] uppercase font-black tracking-[0.2em] text-gray-400">
              <tr>
                <th className="px-8 py-4">Date</th>
                <th className="px-8 py-4">Description</th>
                <th className="px-8 py-4 text-right">Amount</th>
                <th className="px-8 py-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {MOCK_TRANSACTIONS.map((tx) => (
                <tr key={tx.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors group cursor-pointer">
                  <td className="px-8 py-5">
                    <p className="text-sm font-bold dark:text-white leading-none mb-1">{tx.date}</p>
                    <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">14:32 PM</p>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="size-10 rounded-full bg-primary/5 dark:bg-primary/20 flex items-center justify-center text-primary dark:text-white">
                        <span className="material-symbols-outlined text-xl">{tx.icon}</span>
                      </div>
                      <div>
                        <p className="text-sm font-black dark:text-white">{tx.merchant}</p>
                        <p className="text-xs text-gray-400 font-medium italic">{tx.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <p className={`text-sm font-black ${tx.amount > 0 ? 'text-success' : 'dark:text-white'}`}>
                      {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                    {tx.reference && <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{tx.reference}</p>}
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest
                      ${tx.status === TransactionStatus.SUCCESS ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}
                    `}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-8 py-6 bg-gray-50 dark:bg-gray-800/50 flex items-center justify-between">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Showing 1 to {MOCK_TRANSACTIONS.length} of 128 transactions</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 text-xs font-black text-gray-400 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 cursor-not-allowed">Prev</button>
            <button className="px-4 py-2 text-xs font-black text-slate-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 hover:bg-gray-50 transition-all shadow-sm">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transactions;
