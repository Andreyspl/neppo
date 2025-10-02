import { BaseState, ChatContext, StateResponse, Recipe } from '../core/interfaces/State';
import { MealDBService } from '../services/MealDBService';

export class RecipeDisplayState extends BaseState {
  readonly name = 'recipe_display';
  private mealDBService: MealDBService;

  constructor() {
    super();
    this.mealDBService = new MealDBService();
  }

  async handle(input: string, context: ChatContext): Promise<StateResponse> {
    const trimmedInput = input.toLowerCase().trim();

    if (context.currentIngredient && (!trimmedInput || trimmedInput === context.currentIngredient)) {
      try {
        const recipes = await this.mealDBService.searchByIngredient(context.currentIngredient);
        
        if (recipes.length === 0) {
          return this.createMessage(
            `Sorry, I couldn't find any recipes with ${context.currentIngredient}. Try a different ingredient:`,
            undefined,
            ['chicken', 'beef', 'pasta', 'rice', 'salmon', 'back']
          );
        }

        const successMessage = `Found ${recipes.length} amazing recipes with ${context.currentIngredient}! Select one by typing its number:`;
        const options = recipes.map((recipe, index) => `${index + 1}. ${recipe.name}`);
        options.push('back', 'new search');

        return this.createMessage(successMessage, recipes, options);

      } catch (error) {
        return this.createMessage(
          "Sorry, I'm having trouble fetching recipes right now. Would you like to try again or search for a different ingredient?",
          undefined,
          ['try again', 'new search', 'back']
        );
      }
    }

    if (this.isBackCommand(trimmedInput)) {
      delete context.currentIngredient;
      return {
        message: "What ingredient would you like to cook with?",
        state: 'greeting'
      };
    }

    if (this.isNewSearchCommand(trimmedInput)) {
      delete context.currentIngredient;
      return {
        message: "What new ingredient would you like to search for?",
        state: 'ingredient_selection'
      };
    }

    if (this.isRecipeSelection(trimmedInput)) {
      const recipeIndex = this.parseRecipeIndex(trimmedInput);
      const recipes = context.recipes || [];
      
      if (recipeIndex >= 0 && recipeIndex < recipes.length) {
        const selectedRecipe = recipes[recipeIndex];
        if (selectedRecipe) {
          context.selectedRecipe = selectedRecipe;
          return {
            message: `Great choice! Here's what you can do with ${selectedRecipe.name}:`,
            state: 'recipe_details',
            data: { image: selectedRecipe.image },
            options: ['guide cooking', 'full recipe', 'add to shopping list', 'view shopping list', 'back to recipes', 'new search']
          };
        }
      }
    }

    if (!context.currentIngredient) {
      return {
        message: "Please tell me what ingredient you'd like to cook with today:",
        state: 'greeting'
      };
    }

    try {
      const recipes = await this.mealDBService.searchByIngredient(context.currentIngredient);
      
      if (recipes.length === 0) {
        const failedIngredient = context.currentIngredient;
        delete context.currentIngredient;
        return this.createMessage(
          `Sorry, I couldn't find any recipes with ${failedIngredient}. Try a different ingredient:`,
          undefined,
          ['chicken', 'beef', 'pasta', 'rice', 'salmon', 'back']
        );
      }

      const successMessage = `Found ${recipes.length} amazing recipes with ${context.currentIngredient}! Select one by typing its number:`;
      const options = recipes.map((recipe, index) => `${index + 1}. ${recipe.name}`);
      options.push('back', 'new search');

      return this.createMessage(successMessage, recipes, options);

    } catch (error) {
      delete context.currentIngredient;
      return this.createMessage(
        "Sorry, I'm having trouble fetching recipes right now. Would you like to try again or search for a different ingredient?",
        undefined,
        ['try again', 'new search', 'back']
      );
    }
  }

  private async getRecipes(context: ChatContext): Promise<Recipe[]> {
    if (!context.currentIngredient) return [];
    return await this.mealDBService.searchByIngredient(context.currentIngredient);
  }

  private isBackCommand(input: string): boolean {
    return ['back', 'return', 'home'].includes(input);
  }

  private isNewSearchCommand(input: string): boolean {
    return ['new search', 'different ingredient', 'change ingredient'].includes(input);
  }

  private isRecipeSelection(input: string): boolean {
    return /^\d+\.?\s*/.test(input) || /^\d+$/.test(input);
  }

  private parseRecipeIndex(input: string): number {
    const match = input.match(/^(\d+)/);
    return match && match[1] ? parseInt(match[1]) - 1 : -1;
  }
}