import React, { useEffect, useState } from 'react';
import { useLazyQuery } from '@apollo/client';
import { Check, Search } from 'lucide-react';
import { GET_CHAT_LIST_MESSAGES } from '../../utils/apis';
import { PlatformUser } from '../requests/RequestsFeature';

interface ChatProps {
  id: string;
  avatar: string;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  isTyping?: boolean;
  profile: PlatformUser;
}

interface ChatListFeatureProps {
  onOpenConversation: () => void;
  currentChatId: string;
  setCurrentChatId: React.Dispatch<React.SetStateAction<string>>;
  setCurrentChatProfile: React.Dispatch<React.SetStateAction<PlatformUser | undefined>>
}

const ChatListFeature: React.FC<ChatListFeatureProps> = ({
  onOpenConversation,
  currentChatId,
  setCurrentChatId,
  setCurrentChatProfile
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [chats, setChats] = useState<ChatProps[]>([]);
  const [fetchConnections, { data, loading, error }] = useLazyQuery(GET_CHAT_LIST_MESSAGES, { fetchPolicy: 'network-only' });

  const handleConnectionsResponse = (data: any) => {
    const chatList = data?.getChatListMessages;

    if (chatList?.response?.isOk) {
      const parsedChats: ChatProps[] = chatList.data.map((message: any) => {
        return {
          id: message.connectionId,
          avatar: message.profile?.profilePicture || 'https://randomuser.me/api/portraits/lego/1.jpg',
          name: message.profile?.displayName || 'Unknown',
          lastMessage: message.content || '',
          time: message.createdAt ? new Date(message.createdAt).toLocaleTimeString() : '',
          unread: 0, // You can update this if unread logic is available
          online: Math.random() > 0.5, // Placeholder
          profile: message.profile,
          isTyping: false,
        };
      });
      setChats(parsedChats);
    } else {
      console.error(chatList?.response?.message || 'Something went wrong');
    }
  };

  const authToken = localStorage.getItem('token');
  useEffect(() => {
    fetchConnections({
      context: {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      },
    });
  }, []);

  useEffect(() => {
    if (data) {
      handleConnectionsResponse(data);
    }
  }, [data]);

  const filteredChats = chats.filter((chat) =>
    chat.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full h-full flex flex-col overflow-y-auto">
      {/* Search Bar */}
      <div className="px-4 py-2 border-b dark:border-gray-700">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={16} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search messages"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-200"
          />
        </div>
      </div>

      {/* Chat List */}
      <ul className="divide-y divide-gray-100 dark:divide-gray-700">
        {filteredChats.map((chat) => (
          <li key={chat.id} onClick={() => { onOpenConversation(); setCurrentChatId(chat.id); setCurrentChatProfile(chat?.profile) }}>
            <div className={`
              px-4 py-3 flex items-center hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors duration-200
              ${chat.id === currentChatId ? 'bg-blue-50 dark:bg-blue-900/20' : ''}
            `}>
              <div className="relative mr-3">
                <img
                  src={chat.avatar}
                  alt={chat.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                {chat.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <h3 className={`font-medium truncate ${chat.unread > 0 ? 'text-blue-700 dark:text-blue-400' : 'text-gray-900 dark:text-white'}`}>
                    {chat.name}
                  </h3>
                  <span className={`text-xs ${chat.unread > 0 ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>
                    {chat.time}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm truncate max-w-[200px] text-gray-600 dark:text-gray-300">
                    {chat.isTyping ? (
                      <span className="text-blue-600 dark:text-blue-400 italic">typing...</span>
                    ) : (
                      chat.lastMessage
                    )}
                  </p>
                  {chat.unread > 0 ? (
                    <span className="ml-2 bg-blue-500 text-white text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center">
                      {chat.unread}
                    </span>
                  ) : chat.lastMessage.toLowerCase().includes('sent') ? (
                    <Check size={16} className="text-gray-400 ml-1" />
                  ) : null}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChatListFeature;
