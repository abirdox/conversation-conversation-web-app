import React from 'react';
import RightSideNavFeature from '../features/rightSideNav/RightSideNavFeature';
import { X } from 'lucide-react';

interface RightSideNavViewProps {
  onClose: () => void;
}

const RightSideNavView: React.FC<RightSideNavViewProps> = ({ onClose }) => {
  return (
    <div className="h-full w-full bg-white dark:bg-gray-800 border-l dark:border-gray-700 shadow-lg flex flex-col transition-colors duration-300">
      <div className="p-4 flex justify-between items-center border-b dark:border-gray-700">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Info</h2>
        <button 
          onClick={onClose}
          className="p-1 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200"
        >
          <X size={20} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        <RightSideNavFeature />
      </div>
    </div>
  );
};

export default RightSideNavView;