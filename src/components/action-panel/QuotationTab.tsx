"use client";

import { useState, useEffect } from 'react';
import { products } from '@/lib/data';
import { Chat, Message, Product } from '@/lib/types';

interface QuotationTabProps {
  activeChat: Chat;
  onSendMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
}

export default function QuotationTab({ activeChat, onSendMessage }: QuotationTabProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [address, setAddress] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const selectedProduct = products.find(p => p.id === selectedProductId);
  const price = selectedProduct?.price ?? 0;
  const totalAmount = price * quantity;

  const handleAskForAddress = () => {
    onSendMessage({
      chatId: activeChat.id,
      sender: 'business',
      type: 'text',
      content: "To proceed with the quotation, could you please provide the full delivery address?",
    });
  };

  const resetForm = () => {
    setIsCreating(false);
    setAddress('');
    setQuantity(1);
    setSelectedProductId(null);
  };

  const handleSubmitQuotation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) {
      alert("Please select a product.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      // 1. Send PDF message
      onSendMessage({
        chatId: activeChat.id,
        sender: 'business',
        type: 'quotation-pdf',
        fileName: `Quotation_${activeChat.user.name.replace(' ', '_')}.pdf`,
        content: ''
      });
      // 2. Send accompanying text
      onSendMessage({
        chatId: activeChat.id,
        sender: 'business',
        type: 'text',
        content: "Here is your personalized quotation. Please review it and let me know if you have any questions!"
      });

      setIsLoading(false);
      resetForm();
    }, 2000);
  };

  if (!isCreating) {
    return (
      <div className="p-4">
        <button
          onClick={() => setIsCreating(true)}
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
        >
          Create New Quotation
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 flex flex-col h-full">
      <h3 className="text-lg font-bold mb-4">New Quotation</h3>
      <form onSubmit={handleSubmitQuotation} className="space-y-4 flex-1 flex flex-col">
        {/* Form fields... */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Delivery Address</label>
          <textarea value={address} onChange={e => setAddress(e.target.value)} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm"></textarea>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Product</label>
          <select value={selectedProductId ?? ''} onChange={e => setSelectedProductId(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm">
            <option value="">Select a product</option>
            {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Quantity</label>
                <input type="number" value={quantity} onChange={e => setQuantity(Number(e.target.value))} min="1" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Price</label>
                <p className="mt-2 text-gray-900">₹{price.toLocaleString('en-IN')}</p>
            </div>
        </div>
        <div>
            <label className="block text-lg font-bold text-gray-800">Total Amount</label>
            <p className="mt-1 text-2xl font-bold text-gray-900">₹{totalAmount.toLocaleString('en-IN')}</p>
        </div>

        <div className="mt-auto space-y-2 pt-4">
            <button type="button" onClick={handleAskForAddress} className="w-full bg-gray-200 text-gray-800 py-2 rounded-md hover:bg-gray-300">
                Ask for Address
            </button>
            <button type="submit" disabled={isLoading} className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:bg-blue-300">
                {isLoading ? 'Generating...' : 'Generate & Send'}
            </button>
        </div>
      </form>
    </div>
  );
}
