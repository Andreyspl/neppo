export interface ChatMessage {
  id: string;
  content: string;
  timestamp: Date;
  type: 'user' | 'bot';
  data?: unknown;
}

export interface Recipe {
  id: string;
  name: string;
  image: string;
  ingredients: string[];
  instructions: string[];
  category?: string;
}

export interface ChatResponse {
  message: string;
  state: string;
  data?: unknown;
  options?: string[];
}

export interface ApiResponse {
  success: boolean;
  data?: ChatResponse;
  error?: string;
}

export interface ChatContext {
  messages: ChatMessage[];
  userId: string;
  currentIngredient?: string;
  selectedRecipe?: Recipe;
  shoppingList: string[];
  cookingStep?: number;
}