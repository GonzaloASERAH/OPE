import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { BookOpen, BarChart2, BrainCircuit, Settings, Menu, X, Sun, Moon } from 'lucide-react';
import { getSettings, saveSettings } from '../services/storage';

const Layout: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(getSettings().darkMode);
  const location = useLocation();

  useEffect(() => {
    // Apply dark mode to html
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    const settings = getSettings();
    saveSettings({ ...settings, darkMode });
  }, [darkMode]);

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location]);

  const navItems = [
    { to: '/', icon: BookOpen, label: 'Temario' },
    { to: '/progress', icon: BarChart2, label: 'Progreso' },
    { to: '/flashcards', icon: BrainCircuit, label: 'Repaso' },
    { to: '/settings', icon: Settings, label: 'Ajustes' },
  ];

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 
        transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        no-print
      `}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-100 dark:border-slate-700">
          <span className="text-xl font-bold text-sermas-blue dark:text-blue-400">OPE SERMAS</span>
          <button 
            onClick={() => setSidebarOpen(false)} 
            className="lg:hidden text-gray-500"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                ${isActive 
                  ? 'bg-blue-50 text-sermas-blue dark:bg-slate-700 dark:text-blue-400 font-medium' 
                  : 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700'}
              `}
            >
              <item.icon size={20} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-gray-100 dark:border-slate-700">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center justify-center w-full gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-slate-200 bg-gray-100 dark:bg-slate-700 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            {darkMode ? 'Modo Claro' : 'Modo Oscuro'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between h-16 px-4 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 no-print">
          <button onClick={() => setSidebarOpen(true)} className="text-gray-600 dark:text-slate-200">
            <Menu size={24} />
          </button>
          <span className="font-semibold text-gray-800 dark:text-white">OPE SERMAS</span>
          <div className="w-6" /> {/* Spacer */}
        </header>

        {/* Scrollable Area */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 scroll-smooth" id="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;