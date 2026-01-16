
import React from 'react';

const VirtualCards: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h2 className="text-4xl font-black tracking-tight mb-2">Virtual Cards</h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Manage your digital spending with instant-issuance USD cards.</p>
        </div>
        <button className="px-6 py-3 bg-primary text-white font-black rounded-xl shadow-xl shadow-primary/20 flex items-center gap-2 hover:opacity-90 transition-all">
          <span className="material-symbols-outlined text-lg">add_card</span>
          Issue New Card
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Card Preview */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative aspect-[1.586/1] w-full rounded-2xl p-8 text-white shadow-2xl overflow-hidden group">
            {/* Mesh Gradient Background */}
            <div className="absolute inset-0 bg-[#2b395a]" />
            <div className="absolute inset-0 opacity-80" style={{
              backgroundImage: `
                radial-gradient(at 0% 0%, hsla(225,39%,40%,1) 0, transparent 50%), 
                radial-gradient(at 50% 0%, hsla(225,39%,20%,1) 0, transparent 50%), 
                radial-gradient(at 100% 0%, hsla(225,39%,60%,1) 0, transparent 50%)
              `
            }} />
            
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="w-12 h-9 bg-gradient-to-br from-yellow-200 to-yellow-500 rounded-md opacity-90 shadow-inner" />
                <div className="flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                  <span className="text-[10px] font-black uppercase tracking-widest">USD Virtual</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4 text-2xl font-mono tracking-[0.2em] font-medium">
                  <span>****</span>
                  <span>****</span>
                  <span>****</span>
                  <span>4242</span>
                </div>
                <div className="flex gap-8">
                  <div>
                    <p className="text-[8px] font-black uppercase opacity-60 mb-0.5 tracking-widest">Expiry</p>
                    <p className="text-sm font-bold">12/28</p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black uppercase opacity-60 mb-0.5 tracking-widest">CVV</p>
                    <p className="text-sm font-bold">***</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[8px] font-black uppercase opacity-60 mb-0.5 tracking-widest">Card Holder</p>
                  <p className="text-base font-black tracking-widest uppercase">Olatunji Benjamin</p>
                </div>
                <div className="flex -space-x-4">
                  <div className="size-10 rounded-full bg-danger/80 backdrop-blur-sm" />
                  <div className="size-10 rounded-full bg-warning/80 backdrop-blur-sm" />
                </div>
              </div>
            </div>

            <div className="absolute -right-20 -top-20 size-64 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-all duration-700" />
          </div>

          {/* Quick Controls */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-4 flex justify-around shadow-sm">
            {[
              { label: 'Freeze', icon: 'ac_unit', color: 'hover:text-warning' },
              { label: 'Details', icon: 'visibility', color: 'hover:text-primary' },
              { label: 'Terminate', icon: 'delete_forever', color: 'text-danger' },
            ].map((btn, i) => (
              <button key={i} className={`flex flex-col items-center gap-1.5 group transition-all ${btn.color}`}>
                <div className={`size-10 rounded-full flex items-center justify-center transition-all bg-gray-50 dark:bg-gray-800 group-hover:bg-opacity-80`}>
                  <span className="material-symbols-outlined text-xl">{btn.icon}</span>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-inherit">{btn.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Info & Activity */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400 mb-6">Billing Information</h3>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">Billing Address</p>
                <p className="text-sm font-bold text-slate-700 dark:text-gray-200 leading-relaxed">
                  1600 Amphitheatre Parkway<br />Mountain View, CA 94043, US
                </p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">Linked Wallet</p>
                <div className="flex items-center gap-2">
                  <div className="size-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-xs">account_balance_wallet</span>
                  </div>
                  <p className="text-sm font-bold text-slate-700 dark:text-gray-200">Main USD Wallet (**** 8831)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
              <h3 className="font-black">Recent Transactions</h3>
              <button className="text-xs font-bold text-primary hover:underline">View All</button>
            </div>
            <div className="p-8 text-center">
              <span className="material-symbols-outlined text-4xl text-gray-200 mb-2">receipt_long</span>
              <p className="text-sm text-gray-400 font-medium">No transactions found for this card in the last 30 days.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualCards;
