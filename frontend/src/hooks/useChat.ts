import { useState, useCallback, useRef, useEffect } from 'react';
import { chatService } from '../services/chatService';
import { ChatMessage, ChatResponse, Recipe } from '../types/chat';
import { v4 as uuidv4 } from 'uuid';

interface UseChatState {
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
  currentState: string;
  options: string[];
  selectedRecipe: Recipe | null;
  shoppingList: string[];
  cookingStep: number | null;
}

interface UseChatActions {
  sendMessage: (message: string) => Promise<void>;
  resetChat: () => Promise<void>;
  clearError: () => void;
}

export function useChat(): UseChatState & UseChatActions {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentState, setCurrentState] = useState('greeting');
  const [options, setOptions] = useState<string[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [shoppingList, setShoppingList] = useState<string[]>([]);
  const [cookingStep, setCookingStep] = useState<number | null>(null);
  
  const userIdRef = useRef<string>(uuidv4());

  const handleBotResponse = useCallback((response: ChatResponse) => {
    const botMessage: ChatMessage = {
      id: uuidv4(),
      content: response.message,
      timestamp: new Date(),
      type: 'bot',
      data: response.data
    };

    setMessages(prev => [...prev, botMessage]);
    setCurrentState(response.state);
    setOptions(response.options || []);

    if (response.data) {
      const data = response.data as any;
      
      if (data.recipes) {
      }
      
      if (data.recipe || data.selectedRecipe) {
        setSelectedRecipe(data.recipe || data.selectedRecipe);
      }
      
      if (data.shoppingList) {
        setShoppingList(data.shoppingList);
      }
      
      if (typeof data.step === 'number') {
        setCookingStep(data.step);
      }
    }
  }, []);

  useEffect(() => {
    const initializeChat = async () => {
      try {
        const initialResponse = await chatService.sendMessage(userIdRef.current, 'hello');
        handleBotResponse(initialResponse);
      } catch (err) {
        setError('Failed to initialize chat');
      }
    };

    initializeChat();
  }, [handleBotResponse]);

  const sendMessage = useCallback(async (message: string) => {
    if (isLoading) return;

    if (message.trim()) {
      const userMessage: ChatMessage = {
        id: uuidv4(),
        content: message.trim(),
        timestamp: new Date(),
        type: 'user'
      };

      setMessages(prev => [...prev, userMessage]);
    }
    setIsLoading(true);
    setError(null);

    try {
      const response = await chatService.sendMessage(userIdRef.current, message);
      handleBotResponse(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message');
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, handleBotResponse]);

  const resetChat = useCallback(async () => {
    try {
      setIsLoading(true);
      await chatService.resetSession(userIdRef.current);
      
      setMessages([]);
      setCurrentState('greeting');
      setOptions([]);
      setSelectedRecipe(null);
      setShoppingList([]);
      setCookingStep(null);
      setError(null);

      const initialResponse = await chatService.sendMessage(userIdRef.current, 'hello');
      handleBotResponse(initialResponse);
    } catch (err) {
      setError('Failed to reset chat');
    } finally {
      setIsLoading(false);
    }
  }, [handleBotResponse]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    error,
    currentState,
    options,
    selectedRecipe,
    shoppingList,
    cookingStep,
    sendMessage,
    resetChat,
    clearError
  };
}