import { ChatMessage } from '../../types/chat';

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isBot = message.type === 'bot';

  return (
    <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-6`}>
      <div
        className={`max-w-xs lg:max-w-md px-5 py-3 rounded-2xl shadow-sm ${
          isBot
            ? 'bg-gray-50 text-gray-800 border border-gray-200'
            : 'bg-blue-500 text-white shadow-md'
        }`}
      >
        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
        {message.data && (message.data as any).image && (
          <img 
            src={(message.data as any).image} 
            alt="Recipe" 
            className="mt-3 rounded-xl max-w-full h-auto shadow-sm border border-gray-100"
          />
        )}
        <p className={`text-xs mt-1 ${isBot ? 'text-gray-500' : 'text-blue-100'}`}>
          {message.timestamp.toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </p>
      </div>
    </div>
  );
}