import React from 'react';
import { Bell, BellOff, Trash2, Flag, File, Image, Link, Video } from 'lucide-react';

const RightSideNavFeature: React.FC = () => {
  return (
    <div className="p-4">
      <div className="flex flex-col items-center mb-6">
        <div className="relative mb-3">
          <img 
            src="https://randomuser.me/api/portraits/women/44.jpg" 
            alt="Emma Wilson" 
            className="w-20 h-20 rounded-full object-cover border-2 border-white dark:border-gray-700 shadow-sm"
          />
          <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></div>
        </div>
        <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Emma Wilson</h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Product Designer</p>
      </div>
      
      <div className="border-t dark:border-gray-700 pt-4 pb-2">
        <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">Options</h4>
        <ul className="space-y-2">
          <li>
            <button className="w-full flex items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200">
              <Bell size={18} className="text-gray-500 dark:text-gray-400 mr-3" />
              <span className="text-gray-700 dark:text-gray-200">Mute notifications</span>
            </button>
          </li>
          <li>
            <button className="w-full flex items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200">
              <Flag size={18} className="text-gray-500 dark:text-gray-400 mr-3" />
              <span className="text-gray-700 dark:text-gray-200">Report contact</span>
            </button>
          </li>
          <li>
            <button className="w-full flex items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200">
              <Trash2 size={18} className="text-red-500 mr-3" />
              <span className="text-red-500">Clear chat history</span>
            </button>
          </li>
        </ul>
      </div>
      
      <div className="border-t dark:border-gray-700 pt-4 pb-2 mt-2">
        <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">Shared Files</h4>
        <ul className="space-y-3">
          <li className="flex items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded mr-3">
              <File size={18} className="text-blue-600 dark:text-blue-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">Project_Proposal.pdf</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">1.2 MB · Yesterday</p>
            </div>
          </li>
          <li className="flex items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded mr-3">
              <Image size={18} className="text-purple-600 dark:text-purple-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">Design_Mockup.png</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">3.5 MB · 2 days ago</p>
            </div>
          </li>
          <li className="flex items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded mr-3">
              <Link size={18} className="text-green-600 dark:text-green-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">Meeting Link</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Shared · 3 days ago</p>
            </div>
          </li>
          <li className="flex items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200">
            <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded mr-3">
              <Video size={18} className="text-red-600 dark:text-red-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">Presentation_Recording.mp4</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">15.8 MB · Last week</p>
            </div>
          </li>
        </ul>
        <button className="mt-3 text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline">
          View all files
        </button>
      </div>
      
      <div className="border-t dark:border-gray-700 pt-4 mt-2">
        <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">About</h4>
        <p className="text-sm text-gray-700 dark:text-gray-200 mb-2">
          Product Designer at CreativeDesign Co.
        </p>
        <div className="flex items-center mb-1">
          <span className="text-sm text-gray-500 dark:text-gray-400 mr-2">Email:</span>
          <span className="text-sm text-gray-700 dark:text-gray-200">emma.wilson@example.com</span>
        </div>
        <div className="flex items-center">
          <span className="text-sm text-gray-500 dark:text-gray-400 mr-2">Joined:</span>
          <span className="text-sm text-gray-700 dark:text-gray-200">March 2023</span>
        </div>
      </div>
    </div>
  );
};

export default RightSideNavFeature;