import React, { useEffect, useRef, useState } from 'react';
import { Smile, Paperclip, Mic, Image, Send } from 'lucide-react';
import { CREATE_MESSAGE, FIND_ALL_MESSAGES_BY_CONNECTION_ID } from '../../utils/apis';
import { useLazyQuery, useMutation } from '@apollo/client';
import { formatDate } from '../../utils/common';
import { useSocket } from '../../context/SocketContext';
import { Message } from '../../types/entities';

// interface Message {
//   connectionId: string;
//   id: string;
//   content: string;
//   sender: 'me' | 'other';
//   createdAt: string;
//   status: 'sent' | 'delivered' | 'read';
//   isEdited?: boolean;
//   senderId?: string;
// }

interface Props {
  chatId: string;

  messages: Message[];
  newMessage: string;
  setNewMessage: (value: string) => void;
  handleSendMessage: () => void;
  emojiList: string[];
  handleEmojiClick: (emoji: string) => void;
  showEmojiPicker: boolean;
  setShowEmojiPicker: (value: boolean) => void;
  emojiPickerRef: React.RefObject<HTMLDivElement>;
  emojiWrapperRef: React.RefObject<HTMLDivElement>;
  scrollRef: React.RefObject<HTMLDivElement>;
  user: any;
}

const ConversationFeature: React.FC<Props> = ({ 
  chatId,

  messages,
  newMessage,
  setNewMessage,
  handleSendMessage,
  emojiList,
  handleEmojiClick,
  showEmojiPicker,
  setShowEmojiPicker,
  emojiPickerRef,
  emojiWrapperRef,
  scrollRef,
  user,
}) => {

  console.log("messages: ", messages)

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message?.senderId === user?.id ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[75%] rounded-lg px-4 py-2 ${message?.senderId === user?.id
                ? 'bg-blue-500 text-white rounded-br-none'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-none'
                }`}
            >
              <p>{message.content}</p>
              <div
                className={`text-xs mt-1 flex justify-end items-center space-x-1 ${message?.senderId === user?.id ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
                  }`}
              >
                <span>{formatDate(message.createdAt)}</span>
              </div>
            </div>
          </div>
        ))}
        <div ref={scrollRef} />
      </div>

      <div className="p-3 border-t dark:border-gray-700">
        <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2 relative w-full">
          <div className="relative" ref={emojiWrapperRef}>
            <button
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="p-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              <Smile size={20} />
            </button>

            {showEmojiPicker && (
              <div
                ref={emojiPickerRef}
                className="absolute bottom-12 left-0 z-50 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl shadow-xl p-4 w-80 max-h-80 overflow-y-auto grid grid-cols-5 gap-4"
              >
                {emojiList.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => handleEmojiClick(emoji)}
                    className="text-2xl p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className="p-1 ml-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
            <Paperclip size={20} />
          </button>

          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-transparent border-none outline-none px-3 py-1 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSendMessage();
            }}
          />

          <button className="p-1 ml-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
            <Image size={20} />
          </button>

          <button className="p-1 ml-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
            <Mic size={20} />
          </button>

          {newMessage.trim() !== '' && (
            <button
              onClick={handleSendMessage}
              className="p-1 ml-1 text-blue-500 hover:text-blue-600 dark:hover:text-blue-400"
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
