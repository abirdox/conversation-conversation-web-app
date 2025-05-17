import React, { useEffect, useState } from 'react';
import { Smile, Paperclip, Mic, Image, Send } from 'lucide-react';
import { CREATE_MESSAGE, FIND_ALL_MESSAGES_BY_CONNECTION_ID } from '../../utils/apis';
import { useLazyQuery, useMutation } from '@apollo/client';
import { formatDate } from '../../utils/common';

interface Message {
  id: number;
  content: string;
  sender: 'me' | 'other';
  createdAt: string;
  status: 'sent' | 'delivered' | 'read';
  isEdited?: boolean;
  senderId?: string
}

interface Props {
  chatId: string;
}

const ConversationFeature: React.FC<Props> = ({ chatId }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [createMessage] = useMutation(CREATE_MESSAGE);
  const [fetchMessages, { data }] = useLazyQuery(FIND_ALL_MESSAGES_BY_CONNECTION_ID, { fetchPolicy: 'network-only' });
  const authToken = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('mumu_user') ?? '');

  useEffect(() => {
    if (chatId) {
      fetchMessages({
        variables: { connectionId: chatId },
        context: {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        },
      });
    }
  }, [chatId]);

  useEffect(() => {
    if (data?.findAllMessagesByConnectionId?.data) {
      setMessages(data.findAllMessagesByConnectionId.data);
    }
  }, [data]);

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;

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
        setMessages((prev) => [...prev, response.data.createMessage.data]);
        setNewMessage('');

      })
      .catch(err => {
        console.error("Message send failed:", err);
      });
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message?.senderId == user?.id ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[75%] rounded-lg px-4 py-2 ${message?.senderId == user?.id
                ? 'bg-blue-500 text-white rounded-br-none'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-none'
                }`}
            >
              <p>{message.content}</p>
              <div
                className={`text-xs mt-1 flex justify-end items-center space-x-1 ${message?.senderId == user?.id ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
                  }`}
              >
                <span>{formatDate(message?.createdAt)}</span>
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
