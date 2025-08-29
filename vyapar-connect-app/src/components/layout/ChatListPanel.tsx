import { Chat } from '@/lib/types';
import ChatListItem from '@/components/chat/ChatListItem';

interface ChatListPanelProps {
  chats: Chat[];
  activeChatId: string;
  onSelectChat: (chatId: string) => void;
}

export default function ChatListPanel({ chats, activeChatId, onSelectChat }: ChatListPanelProps) {
  // A placeholder for the logo/icon
  const LogoPlaceholder = () => (
    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-3">
      V
    </div>
  );

  // A placeholder for an icon
  const IconPlaceholder = ({char, size = 'sm'}: {char: string, size?: string}) => (
    <span className={`text-gray-500 text-${size}`}>[{char}]</span>
  );

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Panel Header */}
      <header className="flex items-center justify-between p-3 border-b border-gray-200 bg-panel-header">
        <div className="flex items-center">
          <LogoPlaceholder />
          <div>
            <h2 className="text-base font-semibold">VyaparConnect</h2>
            <div className="flex items-center mt-1">
              <span className="h-2 w-2 bg-green-500 rounded-full mr-1.5"></span>
              <p className="text-xs text-gray-600">WhatsApp: Connected</p>
            </div>
          </div>
        </div>
        {/* Placeholder for More Options Icon */}
        <IconPlaceholder char="..." size="lg" />
      </header>

      {/* Search Bar */}
      <div className="p-2 bg-gray-50 border-b border-gray-200">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <IconPlaceholder char="S" />
          </div>
          <input
            type="text"
            placeholder="Search or start new chat"
            className="w-full pl-9 pr-4 py-2 text-sm bg-gray-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {chats.map((chat) => (
          <ChatListItem
            key={chat.id}
            chat={chat}
            isActive={chat.id === activeChatId}
            onSelectChat={onSelectChat}
          />
        ))}
      </div>
    </div>
  );
}
