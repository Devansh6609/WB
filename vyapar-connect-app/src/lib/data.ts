import { Chat, Product, User, Message } from './types';

export const products: Product[] = [
  { id: 'prod1', name: 'Solid Teak Wood Door', price: 15000, imageUrl: '/product-door.jpg' },
  { id: 'prod2', name: 'Premium Plywood Sheets (8x4)', price: 2500, imageUrl: '/product-plywood.jpg' },
  { id: 'prod3', name: 'Waterproof Laminate Flooring', price: 120, imageUrl: '/product-flooring.jpg' },
  { id: 'prod4', name: 'Designer Kitchen Handles (Pack of 10)', price: 800, imageUrl: '/product-handles.jpg' },
  { id: 'prod5', name: 'Asian Paints Emulsion (20L)', price: 4500, imageUrl: '/product-paint.jpg' },
];

const users: { [key: string]: User } = {
  'user1': { id: 'user1', name: 'Ravi Kumar', phone: '+91 98765 43210', avatarUrl: '/avatar1.png' },
  'user2': { id: 'user2', name: 'Priya Sharma', phone: '+91 91234 56789', avatarUrl: '/avatar2.png' },
  'user3': { id: 'user3', name: 'Amit Singh', phone: '+91 99887 76655', avatarUrl: '/avatar3.png' },
};

const messages: Message[] = [
    { id: 'm1', chatId: 'chat1', sender: 'user', content: 'Hello, I am interested in the teak wood door. Is it available?', timestamp: '10:30 AM', type: 'text' },
    { id: 'm2', chatId: 'chat1', sender: 'business', content: 'Hello Ravi! Yes, it is available. We have it in stock.', timestamp: '10:31 AM', type: 'text' },
    { id: 'm3', chatId: 'chat1', sender: 'user', content: 'Great. Can you share the details?', timestamp: '10:32 AM', type: 'text' },
    { id: 'm4', chatId: 'chat2', sender: 'user', content: 'Okay, please send details for the flooring.', timestamp: 'Yesterday', type: 'text'},
    { id: 'm5', chatId: 'chat3', sender: 'user', content: 'Do you have Asian Paints in blue color?', timestamp: 'Yesterday', type: 'text'},
    { id: 'm6', chatId: 'chat3', sender: 'business', content: 'Yes, we have multiple shades of blue. Which one are you looking for?', timestamp: 'Yesterday', type: 'text'},
];

export const chats: Chat[] = [
  {
    id: 'chat1',
    user: users['user1'],
    messages: messages.filter(m => m.chatId === 'chat1'),
    unreadCount: 2,
  },
  {
    id: 'chat2',
    user: users['user2'],
    messages: messages.filter(m => m.chatId === 'chat2'),
    unreadCount: 0,
  },
  {
    id: 'chat3',
    user: users['user3'],
    messages: messages.filter(m => m.chatId === 'chat3'),
    unreadCount: 1,
  },
];
