import { Chat } from '@/lib/types';

interface ChatListItemProps {
  chat: Chat;
  isActive: boolean;
  onSelectChat: (chatId: string) => void;
}

export default function ChatListItem({ chat, isActive, onSelectChat }: ChatListItemProps) {
  const lastMessage = chat.messages[chat.messages.length - 1];

  return (
    <div
      onClick={() => onSelectChat(chat.id)}
      className={`flex items-center p-3 cursor-pointer ${
        isActive ? 'bg-active-chat' : 'hover:bg-gray-100'
      }`}
    >
      {/* Using a standard img tag to avoid Next.js image configuration for now */}
      <img
        src={chat.user.avatarUrl}
        alt={chat.user.name}
        width={48}
        height={48}
        className="rounded-full mr-4 object-cover h-12 w-12"
      />
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">{chat.user.name}</h3>
          <p className="text-xs text-gray-500">{lastMessage.timestamp}</p>
        </div>
        <div className="flex justify-between items-center mt-1">
          <p className="text-sm text-gray-600 truncate">
            {lastMessage.content}
          </p>
          {chat.unreadCount > 0 && (
            <span className="bg-whatsapp-green text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {chat.unreadCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
