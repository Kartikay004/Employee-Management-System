import React, { useContext } from 'react';
import { Menu, Search, Sun, Moon, Bell } from 'lucide-react';
import { ThemeContext } from '../context/ThemeContext';
import { AuthContext } from '../context/AuthContext';

const Header = ({ setIsSidebarOpen }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { user } = useContext(AuthContext);

  return (
    <header className="bg-white dark:bg-dark-card border-b border-gray-200 dark:border-dark-border h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="flex items-center flex-1">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden p-2 mr-3 text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg"
        >
          <Menu size={24} />
        </button>

        <div className="hidden md:flex relative max-w-md w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-dark-border rounded-xl bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-colors"
            placeholder="Search anything..."
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button onClick={toggleTheme} className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full transition-colors">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        <button className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 ml-3 border-l border-gray-200 dark:border-dark-border pl-4">
          <div className="hidden sm:block text-right">
            <div className="text-sm font-semibold text-gray-900 dark:text-white">Admin User</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">{user?.role || 'Admin'}</div>
          </div>
          <img
            src="https://ui-avatars.com/api/?name=Admin+User&background=6366f1&color=fff&bold=true"
            alt="Avatar"
            className="w-9 h-9 rounded-full ring-2 ring-indigo-500/30"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
