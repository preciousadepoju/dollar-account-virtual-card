
import React from 'react';
import { MOCK_USER } from '../constants';

const Settings: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h2 className="text-4xl font-black tracking-tight mb-2">Account Settings</h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Manage your profile, security protocols, and business preferences.</p>
        </div>
        <button className="px-6 py-3 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-sm font-black rounded-xl shadow-sm flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
          <span className="material-symbols-outlined text-lg">history</span>
          Audit Log
        </button>
      </div>

      <div className="border-b border-gray-100 dark:border-gray-800 flex gap-8 whitespace-nowrap overflow-x-auto">
        {['Profile & KYC', 'Security', 'Notifications', 'Team'].map((tab, i) => (
          <button 
            key={tab} 
            className={`pb-4 pt-2 text-sm font-black tracking-tight transition-all relative ${i === 0 ? 'text-primary dark:text-white' : 'text-gray-400 hover:text-gray-600'}`}
          >
            {tab}
            {i === 0 && <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full" />}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-10">
        {/* KYC Status */}
        <section>
          <h3 className="text-xl font-black mb-6 flex items-center gap-2">
            Verification Status
            <span className="material-symbols-outlined text-primary">verified_user</span>
          </h3>
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
            <div className="flex items-center justify-between p-6 bg-success/5 dark:bg-success/10 border-b border-success/10">
              <div className="flex items-center gap-5">
                <div className="size-12 rounded-2xl bg-success/10 flex items-center justify-center text-success">
                  <span className="material-symbols-outlined text-3xl">shield</span>
                </div>
                <div>
                  <p className="text-base font-black dark:text-white">Identity Verification</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Full access granted. Verified on October 24, 2023.</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-success text-white text-[10px] font-black rounded-full uppercase tracking-widest">Approved</span>
                <div className="size-2 bg-success rounded-full animate-pulse" />
              </div>
            </div>
          </div>
        </section>

        {/* Profile Form */}
        <section className="grid lg:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-black mb-2">Personal Details</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">Update your public profile and legal information. Some fields are locked for security.</p>
          </div>
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm space-y-8">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">Full Name</label>
                  <input type="text" defaultValue={MOCK_USER.name} className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-none rounded-xl text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">Business Type</label>
                  <select className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-none rounded-xl text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all">
                    <option>Individual Freelancer</option>
                    <option>LLC / Registered Entity</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2 relative">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">Email Address</label>
                <div className="relative">
                  <input type="email" disabled defaultValue={MOCK_USER.email} className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-800/50 text-gray-400 border-none rounded-xl text-sm font-bold cursor-not-allowed" />
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">lock</span>
                </div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">To change your email, contact priority support.</p>
              </div>
              <div className="flex justify-end pt-4">
                <button className="px-8 py-3 bg-primary text-white font-black rounded-xl hover:opacity-90 transition-all shadow-lg shadow-primary/20">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Security Toggles */}
        <section className="grid lg:grid-cols-3 gap-8 pb-12">
          <div>
            <h3 className="text-xl font-black mb-2">Account Security</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">Add an extra layer of protection to your funds and account data.</p>
          </div>
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm divide-y divide-gray-100 dark:divide-gray-800">
              {[
                { title: 'Two-Factor Authentication (2FA)', text: 'Protect your account with a secondary code from your mobile device.', active: true, icon: 'key' },
                { title: 'Login Alerts', text: 'Receive an email every time your account is accessed from a new device.', active: false, icon: 'notifications_active' },
              ].map((item, i) => (
                <div key={i} className="p-8 flex items-center justify-between gap-6">
                  <div className="flex gap-5">
                    <div className="size-12 rounded-2xl bg-primary/5 dark:bg-primary/20 flex items-center justify-center text-primary dark:text-white shrink-0 shadow-inner">
                      <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                    </div>
                    <div>
                      <p className="text-base font-black dark:text-white mb-1">{item.title}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{item.text}</p>
                    </div>
                  </div>
                  <div className={`
                    w-12 h-6 rounded-full p-1 transition-colors cursor-pointer relative
                    ${item.active ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-800'}
                  `}>
                    <div className={`size-4 bg-white rounded-full shadow-sm transition-transform ${item.active ? 'translate-x-6' : 'translate-x-0'}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Settings;
