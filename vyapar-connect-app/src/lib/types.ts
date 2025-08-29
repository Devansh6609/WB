export interface User {
  id: string;
  name: string;
  phone: string;
  avatarUrl: string;
}

export interface Message {
  id: string;
  chatId: string;
  sender: 'user' | 'business';
  content: string;
  timestamp: string;
  type: 'text' | 'product' | 'quotation-request' | 'quotation-pdf';
  product?: Product; // For product messages
  fileName?: string; // For PDF messages
}

export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
}

export interface Chat {
  id: string;
  user: User;
  messages: Message[];
  unreadCount: number;
}

export interface Quotation {
    customerName: string;
    contactNumber: string;
    deliveryAddress: string;
    product: Product | null;
    quantity: number;
    price: number;
    totalAmount: number;
}
