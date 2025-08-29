import { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
  onShare: () => void;
}

// A placeholder for an icon
const IconPlaceholder = ({char, size = 'sm'}: {char: string, size?: string}) => (
  <span className={`text-white text-${size} mr-2`}>[{char}]</span>
);

export default function ProductCard({ product, onShare }: ProductCardProps) {
  return (
    <div className="p-2 border rounded-lg bg-white shadow-sm">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-24 object-cover rounded-md mb-2"
      />
      <h4 className="font-semibold text-sm">{product.name}</h4>
      <p className="text-gray-600 text-sm mb-2">
        ₹{product.price.toLocaleString('en-IN')}
      </p>
      <button
        onClick={onShare}
        className="w-full bg-whatsapp-green text-white py-1.5 rounded-md text-sm flex items-center justify-center hover:bg-green-700"
      >
        <IconPlaceholder char="W" />
        Share
      </button>
    </div>
  );
}
