import React from 'react';
import ChatListFeature from '../features/chatList/ChatListFeature';
import { Menu, Search, Plus } from 'lucide-react';
import { NavType } from '../utils/types';
import { PlatformUser } from '../features/requests/RequestsFeature';

interface ChatListViewProps {
  onToggleLeftNav: () => void;
  onOpenConversation: () => void;
  isLeftNavOpen: boolean;
  activeNav: NavType
  currentChatId: string;
  setCurrentChatId: React.Dispatch<React.SetStateAction<string>>;
  handleModalOpen: (view: string) => void;
  setCurrentChatProfile: React.Dispatch<React.SetStateAction<PlatformUser | undefined>>
}

const ChatListView: React.FC<ChatListViewProps> = ({
  onToggleLeftNav,
  onOpenConversation,
  isLeftNavOpen,
  activeNav = 'messages',
  currentChatId = "",
  setCurrentChatId = () => { },
  handleModalOpen,
  setCurrentChatProfile

}) => {

  return (
    <div className="h-full flex flex-col border-r dark:border-gray-700 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="px-4 py-3 border-b dark:border-gray-700 flex items-center justify-between">
        <button
          onClick={onToggleLeftNav}
          className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-xl font-semibold text-gray-800 dark:text-white">Messages</h1>
        <button onClick={() => { handleModalOpen("new") }} className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200">
          <Plus size={20} />
        </button>
      </div>
{/* 
      <div className="px-4 py-2 border-b dark:border-gray-700">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={16} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search messages"
            className="block w-full pl-10 pr-3 py-2 border dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-200"
          />
        </div>
      </div> */}

      <div className="flex-1 overflow-y-auto">
        <ChatListFeature
          onOpenConversation={onOpenConversation}
          currentChatId={currentChatId}
          setCurrentChatId={setCurrentChatId}
          setCurrentChatProfile={setCurrentChatProfile}
        />
      </div>
    </div>
  );
};

export default ChatListView;