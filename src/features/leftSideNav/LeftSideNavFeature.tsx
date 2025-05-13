import React from 'react';
import { MessageCircle, Phone, Settings, Users, Bookmark, Archive, HelpCircle, LogOut, Boxes, User, SquareUserRound } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const menuItems = [
  { icon: <MessageCircle size={20} />, label: 'All Messages', active: true },
  { icon: <Boxes size={20} />, label: 'Groups' },
  { icon: <User size={20} />, label: 'Friends' },
  { icon: <Phone size={20} />, label: 'Calls' },
  { icon: <Users size={20} />, label: 'Contacts' },
  { icon: <Bookmark size={20} />, label: 'Saved' },
  { icon: <Archive size={20} />, label: 'Archived' },
];

const profileItems = [
  { icon: <SquareUserRound size={20} />, label: 'Profile', active: false },
  { icon: <Settings size={20} />, label: 'Settings' },
  { icon: <HelpCircle size={20} />, label: 'Help & Feedback' },
];

const LeftSideNavFeature: React.FC = () => {

  const { user, logout } = useAuth();

  return (
    <div className="py-2">
      <nav>
        <ul>
          {menuItems.map((item, index) => (
            <li key={index}>
              <a
                href="#"
                className={`flex items-center px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 ${item.active ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium' : ''
                  }`}
              >
                <span className={`mr-3 ${item.active ? 'text-blue-500 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>
                  {item.icon}
                </span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <br />
      <hr />
      <br />
      <nav>
        <ul>
          {profileItems.map((item, index) => (
            <li key={index}>
              <a
                href="#"
                className={`flex items-center px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 ${item.active ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium' : ''
                  }`}
              >
                <span className={`mr-3 ${item.active ? 'text-blue-500 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>
                  {item.icon}
                </span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="px-4 py-6 mt-6">
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
          <h3 className="font-medium text-blue-700 dark:text-blue-300 mb-2">Pro Features</h3>
          <p className="text-sm text-blue-600/80 dark:text-blue-400/80 mb-3">
            Upgrade to access unlimited calls and advanced features.
          </p>
          {/* <button className="w-full py-2 px-3 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors duration-200">
            Upgrade Now
          </button> */}
        </div>
      </div>

      <div className="p-4 px-8 border-t border-gray-200">
        <button
          onClick={logout}
          className="flex items-center justify-center w-full py-2 px-3 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors duration-200"
        >
          <LogOut size={18} className="mr-3 text-white" />
          Logout
        </button>
      </div>



    </div>
  );
};

export default LeftSideNavFeature;