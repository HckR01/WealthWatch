import React from 'react';
import { Moon, Sun, Shield, Wallet, Menu } from 'lucide-react';

const Navbar = ({ role, setRole, darkMode, setDarkMode, toggleDrawer }) => {
  return (
    <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 px-4 py-3 sm:px-6 lg:px-8 relative z-50">
      <div className="flex items-center justify-between mx-auto">
        <div className="flex items-center gap-2">
          {/* Menu Button for mobile/tablet */}
          <button 
            onClick={toggleDrawer}
            className="p-2 -ml-2 lg:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          >
            <Menu className="h-6 w-6" />
          </button>
          
          <div className="p-2 bg-blue-600 rounded-lg ml-1 lg:ml-0">
            <Wallet className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-white hidden sm:block">WealthWatch</span>
        </div>

        <div className="flex items-center gap-4">
          {/* Role Toggle */}
          <button
            onClick={() => setRole(role === 'Viewer' ? 'Admin' : 'Viewer')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              role === 'Admin'
                ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300'
                : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
            }`}
            title="Toggle Role (Simulate RBAC)"
          >
            <Shield className="h-4 w-4" />
            {role}
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            title="Toggle Dark Mode"
          >
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
