import React, { useEffect, useState } from 'react';
import { Smile, Paperclip, Mic, Image, Send } from 'lucide-react';
import { CREATE_MESSAGE } from '../../utils/apis';
import { useMutation } from '@apollo/client';

interface Message {
  id: number;
  text: string;
  sender: 'me' | 'other';
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  isEdited?: boolean;
}

interface Props {
  chatId: string;
}

// Dummy data generator based on chatId
const getMessagesByChatId = (chatId: string): Message[] => {
  if (chatId === 'chat-123') {
    return [
      {
        id: 1,
        text: 'Hey! How’s the project going?',
        sender: 'me',
        timestamp: '09:00 AM',
        status: 'read',
      },
      {
        id: 2,
        text: 'Pretty good! Almost done with the UI.',
        sender: 'other',
        timestamp: '09:02 AM',
        status: 'read',
      },
    ];
  } else if (chatId === 'chat-456') {
    return [
      {
        id: 1,
        text: 'Don’t forget the client meeting at 4pm.',
        sender: 'me',
        timestamp: '11:00 AM',
        status: 'read',
      },
      {
        id: 2,
        text: 'Thanks! Got it on my calendar.',
        sender: 'other',
        timestamp: '11:01 AM',
        status: 'delivered',
      },
    ];
  } else {
    return [

      {
        id: 1,
        text: 'Don’t forget the client meeting at 4pm.',
        sender: 'me',
        timestamp: '11:00 AM',
        status: 'read',
      },
      {
        id: 2,
        text: 'Thanks! Got it on my calendar.',
        sender: 'other',
        timestamp: '11:01 AM',
        status: 'delivered',
      },
      {
        id: 3,
        text: 'This is a new chat!',
        sender: 'other',
        timestamp: '12:00 PM',
        status: 'sent',
      },
    ];
  }
};

const ConversationFeature: React.FC<Props> = ({ chatId }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [createMessage, { data, loading, error }] = useMutation(CREATE_MESSAGE);
  const authToken = localStorage.getItem('token');

  useEffect(() => {
    const fetchedMessages = getMessagesByChatId(chatId);
    setMessages(fetchedMessages);
  }, [chatId]);

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;

    const newMsg: Message = {
      id: messages.length + 1,
      text: newMessage,
      sender: 'me',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
    };

    // Example variable
    const input = {
      connectionId: chatId,
      content: newMessage,
      messageType: "text", // or "image", "video", etc.
      mediaUrl: null,
      isGroup: false
    };


    createMessage({
      variables: {
        createMessageInput: input
      },
      context: {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      },
    })
      .then(response => {
        console.log("Message response:", response.data.createMessage);
      })
      .catch(err => {
        console.error("Message send failed:", err);
      });

    setMessages((prev) => [...prev, newMsg]);
    setNewMessage('');
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[75%] rounded-lg px-4 py-2 ${message.sender === 'me'
                ? 'bg-blue-500 text-white rounded-br-none'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-none'
                }`}
            >
              <p>{message.text}</p>
              <div
                className={`text-xs mt-1 flex justify-end items-center space-x-1 ${message.sender === 'me' ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
                  }`}
              >
                <span>{message.timestamp}</span>
              </div>
            </div>
          </div>
        ))}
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
          {newMessage.trim() !== '' && (
            <button
              onClick={handleSendMessage}
              className="p-1 ml-1 text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
            >
              <Send size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConversationFeature;
