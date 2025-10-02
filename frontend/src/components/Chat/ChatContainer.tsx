import { useEffect, useRef } from 'react';
import { useChat } from '../../hooks/useChat';
import { MessageBubble } from './MessageBubble';
import { QuickReplies } from './QuickReplies';
import { ChatInput } from './ChatInput';
import { LoadingIndicator } from './LoadingIndicator';
import { RefreshCw, AlertCircle, X } from 'lucide-react';

export function ChatContainer() {
  const {
    messages,
    isLoading,
    error,
    currentState,
    options,
    sendMessage,
    resetChat,
    clearError
  } = useChat();

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);


  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-800">Recipe Finder Bot</h1>
        <button
          onClick={resetChat}
          disabled={isLoading}
          className="flex items-center gap-2 px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50"
        >
          <RefreshCw size={16} />
          Reset
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 m-4 rounded">
          <div className="flex justify-between items-start">
            <div className="flex">
              <AlertCircle className="text-red-500 mr-2 mt-0.5" size={20} />
              <p className="text-red-800">{error}</p>
            </div>
            <button onClick={clearError} className="text-red-500 hover:text-red-700">
              <X size={20} />
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-6 space-y-2">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        
        {isLoading && <LoadingIndicator />}
        
        
        <div ref={messagesEndRef} />
      </div>

      <div className="bg-white border-t border-gray-200 shadow-sm">
        <QuickReplies
          options={options}
          onOptionClick={sendMessage}
          disabled={isLoading}
        />
        <ChatInput
          onSendMessage={sendMessage}
          disabled={isLoading}
          placeholder={
            currentState === 'greeting' 
              ? "Type an ingredient to get started..." 
              : "Type your message..."
          }
        />
      </div>
    </div>
  );
}