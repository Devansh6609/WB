import { Message } from '@/lib/types';

export default function MessageBubble({ message }: { message: Message }) {
  const isBusiness = message.sender === 'business';

  // Base classes for all bubbles
  const bubbleClasses = 'p-3 rounded-lg max-w-md';

  // Conditional classes
  const alignmentClass = isBusiness ? 'self-end' : 'self-start';
  const colorClass = isBusiness ? 'bg-message-out' : 'bg-message-in shadow-sm';

  const finalClasses = `${bubbleClasses} ${alignmentClass} ${colorClass}`;

  const renderContent = () => {
    switch (message.type) {
      case 'product':
        return (
          <div>
            <img src={message.product?.imageUrl} alt={message.product?.name} className="w-full h-auto rounded-md mb-2" />
            <p className="font-semibold">{message.product?.name}</p>
            <p className="text-gray-700">₹{message.product?.price.toLocaleString('en-IN')}</p>
            <p className="mt-1">{message.content}</p>
          </div>
        );
      case 'quotation-pdf':
        return (
          <div className="flex items-center bg-gray-100 p-2 rounded-md">
            <span className="font-mono text-sm">[PDF]</span>
            <span className="ml-2 font-medium">{message.fileName}</span>
          </div>
        );
      default: // 'text' and other types
        return <p>{message.content}</p>;
    }
  };

  return (
    <div className={finalClasses}>
      {renderContent()}
      <p className="text-xs text-gray-500 text-right mt-1">{message.timestamp}</p>
    </div>
  );
}
