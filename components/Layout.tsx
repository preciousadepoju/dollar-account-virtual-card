
import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { MOCK_USER } from '../constants';

interface LayoutProps {
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = () => {
    onLogout();
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
    { name: 'USD Account', icon: 'account_balance_wallet', path: '/details' },
    { name: 'Virtual Cards', icon: 'credit_card', path: '/cards' },
    { name: 'Transactions', icon: 'receipt_long', path: '/transactions' },
    { name: 'Invoices', icon: 'payments', path: '/invoices' },
    { name: 'Settings', icon: 'settings', path: '/settings' },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark">
      {/* Sidebar Overlay for Mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 transform bg-white dark:bg-background-dark border-r border-gray-200 dark:border-gray-800 transition-transform duration-300 lg:static lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-white">
              <span className="material-symbols-outlined font-bold">payments</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-primary dark:text-white">NeoVault</h2>
          </div>

          <nav className="flex-1 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-3 rounded-xl font-medium text-sm transition-all
                  ${isActive 
                    ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-white' 
                    : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-primary dark:hover:text-white'}
                `}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                {item.name}
              </NavLink>
            ))}
            <NavLink
              to="/components"
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-3 rounded-xl font-medium text-sm transition-all
                  ${isActive 
                    ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-white' 
                    : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-primary dark:hover:text-white'}
                `}
            >
              <span className="material-symbols-outlined">auto_awesome_motion</span>
              Components UI
            </NavLink>
          </nav>

          <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-800">
            <div className="bg-gray-50 dark:bg-gray-800/40 rounded-2xl p-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="size-10 rounded-full bg-cover bg-center border border-gray-200" style={{ backgroundImage: "url('https://picsum.photos/100')" }} />
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-bold truncate">{MOCK_USER.name}</p>
                  <div className="flex items-center gap-1 text-success">
                    <span className="material-symbols-outlined text-[14px]">verified</span>
                    <span className="text-[10px] font-black uppercase tracking-widest">Verified</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={handleSignOut}
                className="w-full bg-primary text-white text-xs font-bold py-2.5 rounded-lg hover:opacity-90 transition-all shadow-sm"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 flex items-center justify-between px-6 lg:px-8 bg-white dark:bg-background-dark border-b border-gray-200 dark:border-gray-800 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden p-2 text-gray-500"
              onClick={() => setIsSidebarOpen(true)}
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-gray-400">
              <span>Home</span>
              <span>/</span>
              <span className="text-primary dark:text-white">Dashboard</span>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:gap-6">
            <div className="hidden md:relative md:flex items-center group">
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-gray-100 dark:bg-gray-800 border-none rounded-full text-sm py-2 pl-10 pr-4 w-64 focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">search</span>
            </div>
            <button className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 size-2 bg-danger rounded-full ring-2 ring-white dark:ring-background-dark" />
            </button>
            <div className="size-8 rounded-full bg-cover bg-center ring-2 ring-gray-100 dark:ring-gray-800 cursor-pointer" style={{ backgroundImage: "url('https://picsum.photos/100')" }} />
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
