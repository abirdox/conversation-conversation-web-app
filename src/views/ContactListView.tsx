import React from 'react';
import { Menu, Plus } from 'lucide-react';
import { NavType } from '../utils/types';
import ContactListFeature from '../features/contactList/ContactsListFeature';
import { PlatformUser } from '../features/requests/RequestsFeature';

interface ContactListViewProps {
  onToggleLeftNav: () => void;
  onOpenConversation: () => void;
  isLeftNavOpen: boolean;
  activeNav: NavType
  currentChatId: string;
  setCurrentChatId: React.Dispatch<React.SetStateAction<string>>;
  handleModalOpen: (view: string) => void;
  setCurrentChatProfile: React.Dispatch<React.SetStateAction<PlatformUser | undefined>>
}

const ContactListView: React.FC<ContactListViewProps> = ({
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
        <h1 className="text-xl font-semibold text-gray-800 dark:text-white">Contacts</h1>
        <button onClick={() => { handleModalOpen("new") }} className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200">
          <Plus size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <ContactListFeature
          onOpenConversation={onOpenConversation}
          currentChatId={currentChatId}
          setCurrentChatId={setCurrentChatId}
          setCurrentChatProfile={setCurrentChatProfile}
        />

      </div>
    </div>
  );
};

export default ContactListView;