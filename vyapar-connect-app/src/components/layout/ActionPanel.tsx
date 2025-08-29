"use client"; // This is a client component because it uses useState

import { useState } from 'react';
import ProductsTab from '../action-panel/ProductsTab';
import QuotationTab from '../action-panel/QuotationTab';
import { Chat, Message } from '@/lib/types';

type Tab = 'Products' | 'Quotation';

interface ActionPanelProps {
  activeChat: Chat | undefined;
  onSendMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
}

export default function ActionPanel({ activeChat, onSendMessage }: ActionPanelProps) {
  const [activeTab, setActiveTab] = useState<Tab>('Products');

  if (!activeChat) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">No active chat</p>
      </div>
    );
  }
  const activeUser = activeChat.user;

  const tabButtonStyle = (tabName: Tab) =>
    `w-1/2 py-2 text-sm font-medium text-center cursor-pointer ${
      activeTab === tabName
        ? 'border-b-2 border-blue-600 text-blue-600'
        : 'text-gray-500 hover:bg-gray-100'
    }`;

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Panel Header */}
      <header className="flex items-center justify-between p-3 border-b border-gray-200 bg-panel-header">
        <h2 className="text-base font-semibold">Control Center</h2>
      </header>

      {/* Tab Navigation */}
      <nav className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('Products')}
          className={tabButtonStyle('Products')}
        >
          Products
        </button>
        <button
          onClick={() => setActiveTab('Quotation')}
          className={tabButtonStyle('Quotation')}
        >
          Quotation
        </button>
      </nav>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto bg-gray-50">
        {activeTab === 'Products' ? (
          <ProductsTab
            activeChatId={activeChat.id}
            onSendMessage={onSendMessage}
          />
        ) : (
          <QuotationTab
            activeChat={activeChat}
            onSendMessage={onSendMessage}
          />
        )}
      </div>
    </div>
  );
}
