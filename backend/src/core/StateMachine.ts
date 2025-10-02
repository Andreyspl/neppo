import { BaseState, ChatContext, StateResponse } from './interfaces/State';
import { GreetingState } from '../states/GreetingState';
import { IngredientSelectionState } from '../states/IngredientSelectionState';
import { RecipeDisplayState } from '../states/RecipeDisplayState';
import { RecipeDetailsState } from '../states/RecipeDetailsState';
import { CookingModeState } from '../states/CookingModeState';

export class StateMachine {
  private states: Map<string, BaseState>;
  private currentState: string;

  constructor() {
    this.states = new Map();
    this.currentState = 'greeting';
    this.initializeStates();
  }

  private initializeStates(): void {
    const states = [
      new GreetingState(),
      new IngredientSelectionState(),
      new RecipeDisplayState(),
      new RecipeDetailsState(),
      new CookingModeState()
    ];

    states.forEach(state => {
      this.states.set(state.name, state);
    });
  }

  async processInput(input: string, context: ChatContext): Promise<StateResponse> {
    const state = this.states.get(this.currentState);
    
    if (!state) {
      throw new Error(`Invalid state: ${this.currentState}`);
    }

    const response = await state.handle(input, context);
    this.currentState = response.state;
    
    return response;
  }

  getCurrentState(): string {
    return this.currentState;
  }

  setState(stateName: string): void {
    if (!this.states.has(stateName)) {
      throw new Error(`State ${stateName} does not exist`);
    }
    this.currentState = stateName;
  }

  reset(): void {
    this.currentState = 'greeting';
  }
}