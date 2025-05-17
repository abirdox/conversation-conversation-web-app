import React from 'react';
import { MessageCircle, Phone, Settings, Users, Bookmark, Archive, HelpCircle, LogOut, Boxes, User, SquareUserRound, ArrowDownUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { NavType } from '../../utils/types';

const menuItems = [
  { icon: <MessageCircle size={20} />, label: 'All Messages', value: 'messages' },
  // { icon: <Boxes size={20} />, label: 'Groups', value: 'group' },
  // { icon: <User size={20} />, label: 'Friends', value: 'friends' },
  // { icon: <Phone size={20} />, label: 'Calls', value: 'call' },
  { icon: <Users size={20} />, label: 'Contacts', value: 'contacts' },
  // { icon: <Bookmark size={20} />, label: 'Saved', value: 'saved' },
  // { icon: <Archive size={20} />, label: 'Archived', value: 'archived' },
];

const profileItems = [
  { icon: <SquareUserRound size={20} />, label: 'Profile', value: "profile" },
  { icon: <ArrowDownUp size={20} />, label: 'Requests', value: "requests" },
  { icon: <Settings size={20} />, label: 'Update Password', value: "update_password" },
  // { icon: <Settings size={20} />, label: 'Settings', value: "settings" },
  // { icon: <HelpCircle size={20} />, label: 'Help & Feedback', value: "help" },
];


interface LeftSideNavFeatureProps {
  activeNav: NavType
  setActiveNav: React.Dispatch<React.SetStateAction<NavType>>;
  handleModalOpen: (view: string) => void;
}

const LeftSideNavFeature: React.FC<LeftSideNavFeatureProps> = ({ activeNav, setActiveNav, handleModalOpen }) => {


  const { platformUser, logout } = useAuth();

  console.log("platformUser", platformUser)

  return (
    <div className="py-2">
      <nav>
        <ul>
          {menuItems.map((item, index) => (
            <li key={index}>
              <a
                onClick={() => setActiveNav(item.value as NavType)}
                href="#"
                className={`flex items-center px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 ${item.value == activeNav ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium' : ''
                  }`}
              >
                <span className={`mr-3 ${item.value == activeNav ? 'text-blue-500 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>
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
                onClick={() => { handleModalOpen(item.value) }}
                href="#"
                className={`flex items-center px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 ${item.value == activeNav ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium' : ''
                  }`}
              >
                <span className={`mr-3 ${item.value == activeNav ? 'text-blue-500 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>
                  {item.value == 'profile' ?
                    <img
                      src={platformUser?.profilePicture}
                      alt={
                        platformUser?.profilePicture}
                      className="w-5 h-5 rounded-full object-cover"
                    />
                    : item.icon}
                </span>
                {/* {item.label}  */}
                {item.value == 'profile' ? platformUser?.displayName : item.label}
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
          // onClick={()=>console.log("logout")}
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