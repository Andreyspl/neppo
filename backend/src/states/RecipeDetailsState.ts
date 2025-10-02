import { BaseState, ChatContext, StateResponse } from '../core/interfaces/State';

export class RecipeDetailsState extends BaseState {
  readonly name = 'recipe_details';

  async handle(input: string, context: ChatContext): Promise<StateResponse> {
    const trimmedInput = input.toLowerCase().trim();

    if (!trimmedInput && context.selectedRecipe) {
      return this.createMessage(
        `Here's what you can do with ${context.selectedRecipe.name}:`,
        undefined,
        ['guide cooking', 'full recipe', 'add to shopping list', 'view shopping list', 'back to recipes', 'new search']
      );
    }

    if (this.isBackCommand(trimmedInput)) {
      return {
        message: `Here are the recipes with ${context.currentIngredient}:`,
        state: 'recipe_display'
      };
    }

    if (this.isFullRecipeCommand(trimmedInput)) {
      const recipe = context.selectedRecipe;
      if (recipe) {
        const ingredientsList = recipe.ingredients.map((ing, i) => `${i + 1}. ${ing}`).join('\n');
        const instructionsList = recipe.instructions.map((inst, i) => `${i + 1}. ${inst}`).join('\n\n');
        
        const fullRecipeText = `🍽️ ${recipe.name}\n\n📋 Ingredients:\n${ingredientsList}\n\n👨‍🍳 Instructions:\n${instructionsList}`;
        
        return this.createMessage(
          fullRecipeText,
          { showFullRecipe: true },
          ['guide cooking', 'add to shopping list', 'view shopping list', 'back to recipes', 'new search']
        );
      }
    }

    if (this.isCookingModeCommand(trimmedInput)) {
      context.cookingStep = 0;
      const recipe = context.selectedRecipe;
      if (recipe && recipe.instructions.length > 0) {
        return {
          message: `🍳 Perfect! Let's start cooking ${recipe.name}. I'll guide you step by step through all ${recipe.instructions.length} steps. Ready to begin?`,
          state: 'cooking_mode',
          data: {
            recipe: recipe,
            step: 0,
            totalSteps: recipe.instructions.length,
            startCooking: true
          },
          options: ['start step 1', 'view ingredients', 'exit cooking']
        };
      }
      
      return {
        message: `Perfect! Let's start cooking ${recipe?.name}. I'll guide you step by step.`,
        state: 'cooking_mode',
        data: { step: 0, recipe }
      };
    }

    if (this.isAddToShoppingListCommand(trimmedInput)) {
      if (context.selectedRecipe) {
        context.shoppingList.push(...context.selectedRecipe.ingredients);
        const uniqueItems = [...new Set(context.shoppingList)];
        context.shoppingList = uniqueItems;
        
        return this.createMessage(
          `Great! I've added the ingredients to your shopping list. You now have ${uniqueItems.length} items.`,
          { shoppingList: uniqueItems },
          ['guide cooking', 'full recipe', 'view shopping list', 'back to recipes', 'new search']
        );
      }
    }

    if (this.isViewShoppingListCommand(trimmedInput)) {
      return this.createMessage(
        context.shoppingList.length > 0 
          ? `Your shopping list: ${context.shoppingList.join(', ')}`
          : "Your shopping list is empty.",
        { shoppingList: context.shoppingList },
        ['guide cooking', 'full recipe', 'add to shopping list', 'back to recipes', 'new search']
      );
    }

    if (this.isBackToRecipesCommand(trimmedInput)) {
      const recipes = context.recipes || [];
      if (recipes.length > 0) {
        const successMessage = `Found ${recipes.length} amazing recipes with ${context.currentIngredient}! Select one by typing its number:`;
        const options = recipes.map((recipe, index) => `${index + 1}. ${recipe.name}`);
        options.push('back', 'new search');

        return {
          message: successMessage,
          state: 'recipe_display',
          data: recipes,
          options
        };
      }
      return {
        message: `Here are the recipes with ${context.currentIngredient}:`,
        state: 'recipe_display'
      };
    }

    if (this.isNewSearchCommand(trimmedInput)) {
      delete context.currentIngredient;
      delete context.selectedRecipe;
      delete context.recipes;
      return {
        message: "What ingredient would you like to search for?",
        state: 'ingredient_selection'
      };
    }

    if (!context.selectedRecipe) {
      return {
        message: "No recipe selected. Let me show you the available recipes.",
        state: 'recipe_display'
      };
    }

    return this.createMessage(
      `Here's what you can do with ${context.selectedRecipe.name}:`,
      undefined,
      ['guide cooking', 'full recipe', 'add to shopping list', 'view shopping list', 'back to recipes', 'new search']
    );
  }

  private isBackCommand(input: string): boolean {
    return ['back'].includes(input);
  }

  private isBackToRecipesCommand(input: string): boolean {
    return ['back to recipes', 'return'].includes(input);
  }

  private isCookingModeCommand(input: string): boolean {
    return ['guide cooking', 'start cooking', 'cook', 'cooking mode', 'let\'s cook', 'begin cooking'].includes(input);
  }

  private isFullRecipeCommand(input: string): boolean {
    return ['full recipe', 'show full recipe', 'complete recipe'].includes(input);
  }

  private isAddToShoppingListCommand(input: string): boolean {
    return ['add to shopping list', 'shopping list', 'add ingredients', 'save ingredients'].includes(input);
  }

  private isViewShoppingListCommand(input: string): boolean {
    return ['view shopping list', 'show shopping list', 'my list', 'shopping'].includes(input);
  }

  private isNewSearchCommand(input: string): boolean {
    return ['new search', 'different recipe', 'change ingredient', 'start over'].includes(input);
  }
}