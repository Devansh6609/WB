import { products } from '@/lib/data';
import { Message, Product } from '@/lib/types';
import ProductCard from './ProductCard';

interface ProductsTabProps {
  activeChatId: string;
  onSendMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
}

// A placeholder for an icon
const IconPlaceholder = ({char, size = 'sm'}: {char: string, size?: string}) => (
  <span className={`text-gray-500 text-${size}`}>[{char}]</span>
);

export default function ProductsTab({ activeChatId, onSendMessage }: ProductsTabProps) {
  const handleShareProduct = (product: Product) => {
    onSendMessage({
      chatId: activeChatId,
      sender: 'business',
      type: 'product',
      content: `Here are the details for the ${product.name}.`,
      product: product,
    });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Search Bar */}
      <div className="p-2">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <IconPlaceholder char="S" />
          </div>
          <input
            type="text"
            placeholder="Search products..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-gray-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>
      {/* Product List */}
      <div className="flex-1 overflow-y-auto p-2 grid grid-cols-2 gap-2">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onShare={() => handleShareProduct(product)}
          />
        ))}
      </div>
    </div>
  );
}
