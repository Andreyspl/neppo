import { StateMachine } from './StateMachine';
import { ChatContext, ChatMessage, StateResponse } from './interfaces/State';
import { v4 as uuidv4 } from 'uuid';

export class ChatBot {
  private stateMachine: StateMachine;
  private sessions: Map<string, ChatContext>;

  constructor() {
    this.stateMachine = new StateMachine();
    this.sessions = new Map();
  }

  async processMessage(userId: string, message: string): Promise<StateResponse> {
    const context = this.getOrCreateSession(userId);
    
    const userMessage: ChatMessage = {
      id: uuidv4(),
      content: message,
      timestamp: new Date(),
      type: 'user'
    };
    
    context.messages.push(userMessage);
    
    const response = await this.stateMachine.processInput(message, context);
    
    const botMessage: ChatMessage = {
      id: uuidv4(),
      content: response.message,
      timestamp: new Date(),
      type: 'bot'
    };
    
    context.messages.push(botMessage);
    
    return response;
  }

  getSession(userId: string): ChatContext | undefined {
    return this.sessions.get(userId);
  }

  resetSession(userId: string): void {
    const context = this.getOrCreateSession(userId);
    context.messages = [];
    delete context.currentIngredient;
    delete context.selectedRecipe;
    delete context.recipes;
    context.shoppingList = [];
    delete context.cookingStep;
    
    this.stateMachine.reset();
  }

  private getOrCreateSession(userId: string): ChatContext {
    if (!this.sessions.has(userId)) {
      this.sessions.set(userId, {
        messages: [],
        userId,
        shoppingList: []
      });
    }
    
    return this.sessions.get(userId)!;
  }
}