export interface ChatMessage {
  id: string;
  content: string;
  timestamp: Date;
  type: 'user' | 'bot';
}

export interface ChatContext {
  messages: ChatMessage[];
  userId: string;
  currentIngredient?: string | undefined;
  selectedRecipe?: Recipe | undefined;
  recipes?: Recipe[] | undefined;
  shoppingList: string[];
  cookingStep?: number | undefined;
}

export interface Recipe {
  id: string;
  name: string;
  image: string;
  ingredients: string[];
  instructions: string[];
  category?: string | undefined;
}

export interface StateResponse {
  message: string;
  state: string;
  data?: unknown;
  options?: string[] | undefined;
}

export abstract class BaseState {
  abstract readonly name: string;
  
  abstract handle(input: string, context: ChatContext): Promise<StateResponse>;
  
  protected createMessage(content: string, data?: unknown, options?: string[]): StateResponse {
    return {
      message: content,
      state: this.name,
      data,
      options
    };
  }
}