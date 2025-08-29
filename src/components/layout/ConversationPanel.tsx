"use client";

import { useState } from 'react';
import { Chat, Message } from '@/lib/types';
import MessageBubble from '@/components/conversation/MessageBubble';

// A placeholder for an icon
const IconPlaceholder = ({char, size = 'sm'}: {char: string, size?: string}) => (
  <span className={`text-gray-500 text-${size} cursor-pointer hover:text-gray-700`}>[{char}]</span>
);

interface ConversationPanelProps {
  activeChat: Chat | undefined;
  onSendMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
}

export default function ConversationPanel({ activeChat, onSendMessage }: ConversationPanelProps) {
  const [message, setMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !activeChat) return;

    onSendMessage({
      chatId: activeChat.id,
      sender: 'business',
      content: message,
      type: 'text',
    });

    setMessage('');
  };

  if (!activeChat) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-100">
        <p className="text-gray-500">Select a chat to start messaging</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-gray-200">
      {/* Panel Header */}
      <header className="flex items-center justify-between p-3 border-b border-gray-300 bg-panel-header">
        <div className="flex items-center">
          <img
            src={activeChat.user.avatarUrl}
            alt={activeChat.user.name}
            width={40}
            height={40}
            className="rounded-full mr-3 object-cover h-10 w-10"
          />
          <div>
            <h2 className="text-base font-semibold">{activeChat.user.name}</h2>
            <p className="text-xs text-gray-600">{activeChat.user.phone}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <IconPlaceholder char="Call" size="md" />
          <IconPlaceholder char="..." size="lg" />
        </div>
      </header>

      {/* Chat Window */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-100">
        {activeChat.messages.map((message) => (
          <div key={message.id} className="flex flex-col">
            <MessageBubble message={message} />
          </div>
        ))}
      </div>

      {/* Message Input Bar */}
      <footer className="p-3 bg-panel-header">
        <form onSubmit={handleSendMessage} className="flex items-center bg-white rounded-lg p-2">
           <IconPlaceholder char="E" size="lg" />
           <IconPlaceholder char="C" size="lg" />
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 mx-2 px-2 py-1 bg-transparent focus:outline-none"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type="submit" className="text-blue-500 font-semibold">
            <IconPlaceholder char="Send" size="lg" />
          </button>
        </form>
      </footer>
    </div>
  );
}
