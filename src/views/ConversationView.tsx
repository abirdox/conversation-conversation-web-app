import React from 'react';
import ConversationFeature from '../features/conversation/ConversationFeature';
import { ChevronLeft, Phone, Video, Info, MoreVertical } from 'lucide-react';
import { PlatformUser } from '../features/requests/RequestsFeature';

interface ConversationViewProps {
  onBack: () => void;
  onToggleRightNav: () => void;
  onStartCall: () => void;
  isSmallScreen: boolean;
  isRightNavOpen: boolean;
  currentChatId: string;
  currentChatProfile: PlatformUser | undefined
}

const ConversationView: React.FC<ConversationViewProps> = ({
  onBack,
  onToggleRightNav,
  onStartCall,
  isSmallScreen,
  isRightNavOpen,
  currentChatId,
  currentChatProfile
}) => {
  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="px-4 py-3 border-b dark:border-gray-700 flex items-center justify-between">
        <div className="flex items-center">
          {/* {isSmallScreen && ( */}
          <button
            onClick={onBack}
            className="p-2 mr-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
          >
            <ChevronLeft size={20} />
          </button>
          {/* )} */}
          <div className="flex items-center">
            <div className="relative">
              <img
                src={currentChatProfile?.profilePicture}
                alt="Emma Wilson"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></div>
            </div>
            <div className="ml-3">
              <h2 className="font-medium text-gray-900 dark:text-white">{currentChatProfile?.displayName}</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">Online</p>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <button
            onClick={onStartCall}
            className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
          >
            <Phone size={20} />
          </button>
          <button
            onClick={onStartCall}
            className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
          >
            <Video size={20} />
          </button>
          <button
            onClick={onToggleRightNav}
            className={`p-2 rounded-full transition-all duration-200 ${isRightNavOpen
                ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
          >
            <Info size={20} />
          </button>
          <button className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <ConversationFeature chatId={currentChatId} />
      </div>
    </div>
  );
};

export default ConversationView;