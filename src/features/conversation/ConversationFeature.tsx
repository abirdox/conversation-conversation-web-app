import React, { useState } from 'react';
import { Smile, Paperclip, Mic, Image, Send } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'me' | 'other';
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  isEdited?: boolean;
}

const messages: Message[] = [
  {
    id: 1,
    text: "Hi Emma! How are you doing today?",
    sender: "me",
    timestamp: "10:12 AM",
    status: "read"
  },
  {
    id: 2,
    text: "Hey! I'm good, thanks for asking. Just finishing up some work before lunch.",
    sender: "other",
    timestamp: "10:14 AM",
    status: "read"
  },
  {
    id: 3,
    text: "Have you looked over the design files I sent yesterday?",
    sender: "me",
    timestamp: "10:15 AM",
    status: "read"
  },
  {
    id: 4,
    text: "Yes, they look great! I have a few comments though. Can we discuss them over a call?",
    sender: "other",
    timestamp: "10:17 AM",
    status: "read"
  },
  {
    id: 5,
    text: "Sure, that works for me. How about at 2pm?",
    sender: "me",
    timestamp: "10:18 AM",
    status: "read"
  },
  {
    id: 6,
    text: "Perfect! I'll send you a calendar invite.",
    sender: "other",
    timestamp: "10:19 AM",
    status: "read"
  },
  {
    id: 7,
    text: "I'll be sharing the presentation as well during the call, so we can go through it together.",
    sender: "other",
    timestamp: "10:20 AM",
    status: "read"
  },
  {
    id: 8,
    text: "Sounds good. I'll prepare my questions before the call.",
    sender: "me",
    timestamp: "10:22 AM",
    status: "delivered"
  },
  {
    id: 9,
    text: "Great! Looking forward to our discussion.",
    sender: "other",
    timestamp: "10:23 AM",
    status: "sent"
  },
];

const ConversationFeature: React.FC = () => {
  const [newMessage, setNewMessage] = useState('');
  
  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;
    
    // Logic to send message would go here
    console.log('Sending message:', newMessage);
    
    setNewMessage('');
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message) => (
          <div 
            key={message.id} 
            className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`
                max-w-[75%] rounded-lg px-4 py-2 
                ${message.sender === 'me' 
                  ? 'bg-blue-500 text-white rounded-br-none' 
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-none'
                }
              `}
            >
              <p>{message.text}</p>
              <div className={`text-xs mt-1 flex justify-end items-center space-x-1 
                ${message.sender === 'me' ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'}`}
              >
                <span>{message.timestamp}</span>
                {message.sender === 'me' && (
                  <span>
                    {message.status === 'read' && (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                      </svg>
                    )}
                    {message.status === 'delivered' && (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M18 7l-1.41-1.41-6.34 6.34 1.41 1.41L18 7zm4.24-1.41L11.66 16.17 7.48 12l-1.41 1.41L11.66 19l12-12-1.42-1.41zM.41 13.41L6 19l1.41-1.41L1.83 12 .41 13.41z" />
                      </svg>
                    )}
                    {message.status === 'sent' && (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                      </svg>
                    )}
                  </span>
                )}
                {message.isEdited && <span>(edited)</span>}
              </div>
            </div>
          </div>
        ))}
        
        <div className="text-center text-xs text-gray-500 dark:text-gray-400 py-2">
          Emma is typing...
        </div>
      </div>
      
      <div className="p-3 border-t dark:border-gray-700">
        <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2">
          <button className="p-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors duration-200">
            <Smile size={20} />
          </button>
          <button className="p-1 ml-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors duration-200">
            <Paperclip size={20} />
          </button>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-transparent border-none outline-none px-3 py-1 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          />
          <button className="p-1 ml-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors duration-200">
            <Image size={20} />
          </button>
          <button className="p-1 ml-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors duration-200">
            <Mic size={20} />
          </button>
          {newMessage.trim() !== '' ? (
            <button 
              onClick={handleSendMessage}
              className="p-1 ml-1 text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
            >
              <Send size={20} />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ConversationFeature;