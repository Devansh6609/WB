"use client"; // This page is interactive, so it must be a client component

import { useState } from 'react';
import ChatListPanel from "@/components/layout/ChatListPanel";
import ConversationPanel from "@/components/layout/ConversationPanel";
import ActionPanel from "@/components/layout/ActionPanel";
import { chats as initialChats } from '@/lib/data';
import { Chat, Message } from '@/lib/types';

export default function Home() {
  const [chats, setChats] = useState<Chat[]>(initialChats);
  const [activeChatId, setActiveChatId] = useState<string>('chat1');

  const activeChat = chats.find(c => c.id === activeChatId);

  const handleSelectChat = (chatId: string) => {
    setActiveChatId(chatId);
  };

  const handleSendMessage = (newMessage: Omit<Message, 'id' | 'timestamp'>) => {
    if (!activeChat) return;

    const message: Message = {
      ...newMessage,
      id: `m${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    };

    const updatedChats = chats.map(chat => {
      if (chat.id === activeChatId) {
        return {
          ...chat,
          messages: [...chat.messages, message],
        };
      }
      return chat;
    });

    setChats(updatedChats);
  };


  return (
    <main className="flex h-screen max-h-screen w-full bg-white overflow-hidden">
      <div className="w-[25%] border-r border-gray-200">
        <ChatListPanel
          chats={chats}
          activeChatId={activeChatId}
          onSelectChat={handleSelectChat}
        />
      </div>
      <div className="w-[45%] border-r border-gray-200">
        <ConversationPanel
          key={activeChatId} // Add key to force re-render on chat change
          activeChat={activeChat}
          onSendMessage={handleSendMessage}
        />
      </div>
      <div className="w-[30%]">
        <ActionPanel
           key={`${activeChatId}-action`}
           activeChat={activeChat}
           onSendMessage={handleSendMessage}
        />
      </div>
    </main>
  );
}
