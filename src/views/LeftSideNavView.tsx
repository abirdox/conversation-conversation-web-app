import React from 'react';
import LeftSideNavFeature from '../features/leftSideNav/LeftSideNavFeature';
import { useTheme } from '../context/ThemeContext';
import { X, Moon, Sun, Heart } from 'lucide-react';

interface LeftSideNavViewProps {
  onClose: () => void;
}

const LeftSideNavView: React.FC<LeftSideNavViewProps> = ({ onClose }) => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="h-full w-full bg-white dark:bg-gray-800 shadow-lg flex flex-col transition-colors duration-300">
      <div className="p-4 flex justify-between items-center border-b dark:border-gray-700">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Menu</h2>
        <button 
          onClick={onClose}
          className="p-1 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 md:hidden"
        >
          <X size={20} />
        </button>
      </div>
      
      {/* Theme Toggler */}
      <div className="p-4 border-b dark:border-gray-700">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Theme</p>
        <div className="flex space-x-2">
          <button 
            onClick={() => setTheme('light')}
            className={`p-2 rounded-full flex items-center justify-center transition-all duration-200 ${
              theme === 'light' 
                ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300' 
                : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <Sun size={18} />
          </button>
          <button 
            onClick={() => setTheme('dark')}
            className={`p-2 rounded-full flex items-center justify-center transition-all duration-200 ${
              theme === 'dark' 
                ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300' 
                : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <Moon size={18} />
          </button>
          <button 
            onClick={() => setTheme('romantic')}
            className={`p-2 rounded-full flex items-center justify-center transition-all duration-200 ${
              theme === 'romantic' 
                ? 'bg-pink-100 text-pink-600 dark:bg-pink-900 dark:text-pink-300' 
                : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <Heart size={18} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <LeftSideNavFeature />
      </div>
    </div>
  );
};

export default LeftSideNavView;