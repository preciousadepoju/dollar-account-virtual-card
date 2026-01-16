
import React from 'react';

const ComponentsDemo: React.FC = () => {
  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded">System v2.4</span>
        </div>
        <h1 className="text-5xl font-black tracking-tight mb-4">UI Component System</h1>
        <p className="text-lg text-gray-500 max-w-2xl font-medium">A rigorous, high-fidelity design language for production USD banking interfaces. Built for trust and speed.</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        <section className="lg:col-span-8 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-xl font-black tracking-tight uppercase">Action Elements</h2>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Buttons & States</span>
          </div>
          <div className="grid sm:grid-cols-3 gap-10">
            <div className="space-y-4">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Primary</p>
              <button className="w-full h-12 bg-primary text-white text-sm font-black rounded-xl shadow-lg shadow-primary/20">Indigo Solid</button>
              <button className="w-full h-12 bg-primary/10 text-primary text-sm font-black rounded-xl">Indigo Ghost</button>
              <button className="w-full h-12 bg-gray-100 text-gray-400 text-sm font-black rounded-xl cursor-not-allowed" disabled>Disabled</button>
            </div>
            <div className="space-y-4">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Functional</p>
              <button className="w-full h-12 border-2 border-primary text-primary text-sm font-black rounded-xl">Outlined</button>
              <button className="w-full h-12 bg-gray-50 dark:bg-gray-800 text-slate-700 dark:text-gray-200 text-sm font-black rounded-xl">Secondary</button>
              <div className="flex gap-2">
                <button className="flex-1 h-12 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined">more_horiz</span></button>
                <button className="flex-1 h-12 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined">download</span></button>
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Danger</p>
              <button className="w-full h-12 bg-danger text-white text-sm font-black rounded-xl">Sharp Red</button>
              <button className="w-full h-12 border border-danger text-danger text-sm font-black rounded-xl">Red Ghost</button>
              <div className="p-4 bg-danger/5 rounded-xl border border-danger/10 italic text-[11px] text-danger font-bold leading-relaxed">
                High-intent actions should use sharp red.
              </div>
            </div>
          </div>
        </section>

        <section className="lg:col-span-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
          <h2 className="text-xl font-black mb-10 tracking-tight uppercase">Status Indicators</h2>
          <div className="space-y-4">
            {[
              { label: 'Completed', color: 'bg-success', text: 'text-success' },
              { label: 'Pending', color: 'bg-warning', text: 'text-warning' },
              { label: 'Terminated', color: 'bg-danger', text: 'text-danger' },
              { label: 'Inactive', color: 'bg-gray-400', text: 'text-gray-400' },
            ].map(s => (
              <div key={s.label} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <span className={`text-sm font-black ${s.text} flex items-center gap-3`}>
                  <span className={`size-2.5 rounded-full ${s.color} ${s.label === 'Completed' ? 'animate-pulse' : ''}`} />
                  {s.label}
                </span>
                <span className="text-[9px] font-mono text-gray-400 uppercase">bg-{s.color.split('-')[1]}/10</span>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-12 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-10 shadow-sm">
          <h2 className="text-xl font-black mb-10 tracking-tight uppercase">Typography Scale</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <div><p className="text-5xl font-black">Aa</p><p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">Inter Black 900</p></div>
            <div><p className="text-5xl font-bold">Aa</p><p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">Inter Bold 700</p></div>
            <div><p className="text-5xl font-medium">Aa</p><p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">Inter Medium 500</p></div>
            <div><p className="text-5xl font-normal">Aa</p><p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">Inter Regular 400</p></div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ComponentsDemo;
