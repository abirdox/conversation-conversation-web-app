import React, { useState } from 'react';
import { Check, Clock } from 'lucide-react';

interface ChatProps {
  id: string;
  avatar: string;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  isTyping?: boolean;
}

const chats: ChatProps[] = [
  {
    id: "1",
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    name: 'Emma Wilson',
    lastMessage: "'I'll send you the details later'",
    time: '2m',
    unread: 3,
    online: true,
    isTyping: true
  },
  {
    id: "2",
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    name: 'James Connor',
    lastMessage: 'The meeting is scheduled for tomorrow',
    time: '25m',
    unread: 0,
    online: true
  },
  {
    id: "3",
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    name: 'Olivia Parker',
    lastMessage: 'Did you check the latest design?',
    time: '1h',
    unread: 1,
    online: false
  },
  {
    id: "4",
    avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
    name: 'Daniel Smith',
    lastMessage: 'Thanks for your help!',
    time: '3h',
    unread: 0,
    online: false
  },
  {
    id: "5",
    avatar: 'https://randomuser.me/api/portraits/women/24.jpg',
    name: 'Sophia Chen',
    lastMessage: `'Let's meet for coffee this weekend'`,
    time: '1d',
    unread: 0,
    online: true
  },
  {
    id: "6",
    avatar: 'https://randomuser.me/api/portraits/men/29.jpg',
    name: 'Michael Johnson',
    lastMessage: "'I've sent you the report'",
    time: '1d',
    unread: 0,
    online: false
  },
  {
    id: "7",
    avatar: 'https://randomuser.me/api/portraits/women/13.jpg',
    name: 'Ava Martinez',
    lastMessage: 'How was your trip?',
    time: '2d',
    unread: 0,
    online: false
  },
  {
    id: "8",
    avatar: 'https://randomuser.me/api/portraits/men/55.jpg',
    name: 'Ethan Williams',
    lastMessage: 'Can you help me with the project?',
    time: '3d',
    unread: 0,
    online: true
  },
  {
    id: "9",
    avatar: 'https://randomuser.me/api/portraits/women/41.jpg',
    name: 'Isabella Taylor',
    lastMessage: 'Happy birthday! 🎉',
    time: '6d',
    unread: 0,
    online: false
  },
  {
    id: "10",
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    name: 'William Brown',
    lastMessage: 'See you tomorrow',
    time: '1w',
    unread: 0,
    online: false
  }
];

interface ChatListFeatureProps {
  onOpenConversation: () => void;
  currentChatId: string;
  setCurrentChatId: React.Dispatch<React.SetStateAction<string>>;
}

const ChatListFeature: React.FC<ChatListFeatureProps> = ({ onOpenConversation, currentChatId, setCurrentChatId }) => {

  return (
    <ul>
      {chats.map((chat, index) => (
        <li key={index} onClick={() => { onOpenConversation(); setCurrentChatId(chat.id) }}>
          <div className={`
            px-4 py-3 flex items-center hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors duration-200
            ${chat.id == currentChatId ? 'bg-blue-50 dark:bg-blue-900/20' : ''}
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
                ) : chat.lastMessage.includes('sent') ? (
                  <Check size={16} className="text-gray-400 ml-1" />
                ) : null}
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ChatListFeature;