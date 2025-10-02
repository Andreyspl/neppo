import { BaseState, ChatContext, StateResponse } from '../core/interfaces/State';
import { MealDBService } from '../services/MealDBService';

export class IngredientSelectionState extends BaseState {
  readonly name = 'ingredient_selection';
  private mealDBService: MealDBService;

  constructor() {
    super();
    this.mealDBService = new MealDBService();
  }

  async handle(input: string, context: ChatContext): Promise<StateResponse> {
    const trimmedInput = input.toLowerCase().trim();

    if (this.isBackCommand(trimmedInput)) {
      return this.createMessage(
        "👋 Welcome to Recipe Finder! I'll help you discover delicious recipes based on ingredients you have. What ingredient would you like to cook with?",
        undefined,
        ['chicken', 'beef', 'pasta', 'rice', 'salmon', 'carrot', 'onion']
      );
    }

    if (this.isValidIngredient(trimmedInput)) {
      context.currentIngredient = trimmedInput;
      
      try {
        const recipes = await this.mealDBService.searchByIngredient(trimmedInput);
        
        if (recipes.length === 0) {
          return this.createMessage(
            `Sorry, I couldn't find any recipes with ${trimmedInput}. Try a different ingredient:`,
            undefined,
            ['chicken', 'beef', 'pasta', 'rice', 'salmon', 'carrot', 'onion']
          );
        }

        context.recipes = recipes;
        
        const successMessage = `Found ${recipes.length} amazing recipes with ${trimmedInput}! Select one by typing its number:`;
        const options = recipes.map((recipe, index) => `${index + 1}. ${recipe.name}`);
        options.push('back', 'new search');

        return {
          message: successMessage,
          state: 'recipe_display',
          data: recipes,
          options
        };
      } catch (error) {
        return this.createMessage(
          "Sorry, I'm having trouble fetching recipes right now. Would you like to try again or search for a different ingredient?",
          undefined,
          ['try again', 'new search', 'back']
        );
      }
    }

    return this.createMessage(
      "Please tell me what ingredient you'd like to cook with today:",
      undefined,
      ['chicken', 'beef', 'pasta', 'rice', 'salmon', 'carrot', 'onion']
    );
  }

  private isValidIngredient(input: string): boolean {
    return input.length >= 2 && /^[a-zA-Z\s]+$/.test(input) && input.length <= 30;
  }

  private isBackCommand(input: string): boolean {
    return ['back', 'return', 'start over', 'restart'].includes(input);
  }
}