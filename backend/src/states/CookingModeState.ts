import { BaseState, ChatContext, StateResponse } from '../core/interfaces/State';

export class CookingModeState extends BaseState {
  readonly name = 'cooking_mode';

  async handle(input: string, context: ChatContext): Promise<StateResponse> {
    const trimmedInput = input.toLowerCase().trim();

    if (this.isExitCommand(trimmedInput)) {
      delete context.cookingStep;
      const recipe = context.selectedRecipe;
      return {
        message: `Hope you enjoyed cooking ${recipe?.name}! What would you like to do next?`,
        state: 'recipe_details',
        options: ['guide cooking', 'full recipe', 'add to shopping list', 'view shopping list', 'back to recipes', 'new search']
      };
    }

    if (!context.selectedRecipe) {
      return {
        message: "No recipe selected for cooking mode.",
        state: 'recipe_details'
      };
    }

    const recipe = context.selectedRecipe;
    const currentStep = context.cookingStep ?? 0;
    const instructions = recipe.instructions;

    if (this.isStartStepCommand(trimmedInput)) {
      context.cookingStep = 0;
      return this.handleCurrentStep(context, 0, instructions);
    }

    if (this.isViewIngredientsCommand(trimmedInput)) {
      return this.createMessage(
        `📋 Ingredients for ${recipe.name}:\n\n${recipe.ingredients.map((ing, i) => `${i + 1}. ${ing}`).join('\n')}`,
        { 
          recipe: recipe,
          ingredients: recipe.ingredients,
          showIngredients: true 
        },
        ['start step 1', 'back to cooking', 'exit cooking']
      );
    }

    if (this.isNextStepCommand(trimmedInput)) {
      return this.handleNextStep(context, currentStep, instructions);
    }

    if (this.isPreviousStepCommand(trimmedInput)) {
      return this.handlePreviousStep(context, currentStep, instructions);
    }


    if (this.isStepNumberCommand(trimmedInput)) {
      const stepNumber = this.parseStepNumber(trimmedInput);
      if (stepNumber >= 1 && stepNumber <= instructions.length) {
        context.cookingStep = stepNumber - 1;
        return this.handleCurrentStep(context, stepNumber - 1, instructions);
      }
    }

    return this.handleCurrentStep(context, currentStep, instructions);
  }

  private handleNextStep(context: ChatContext, currentStep: number, instructions: string[]): StateResponse {
    if (currentStep >= instructions.length - 1) {
      delete context.cookingStep;
      const recipe = context.selectedRecipe!;
      return {
        message: `🎉 Congratulations! You've successfully completed cooking ${recipe.name}!\n\n🍽️ Your delicious meal is ready to enjoy! I hope you had a great cooking experience.\n\n✨ Bon appétit!`,
        state: 'recipe_details',
        data: { 
          completed: true,
          cookingTime: 'completed'
        },
        options: ['guide cooking', 'full recipe', 'try new recipe', 'back to recipes', 'new search']
      };
    }

    context.cookingStep = currentStep + 1;
    return this.handleCurrentStep(context, currentStep + 1, instructions);
  }

  private handlePreviousStep(context: ChatContext, currentStep: number, instructions: string[]): StateResponse {
    if (currentStep <= 0) {
      return this.createMessage(
        "You're already at the first step.",
        { step: currentStep, totalSteps: instructions.length },
        ['next', 'repeat', 'exit cooking']
      );
    }

    context.cookingStep = currentStep - 1;
    return this.handleCurrentStep(context, currentStep - 1, instructions);
  }

  private handleCurrentStep(context: ChatContext, stepIndex: number, instructions: string[]): StateResponse {
    const step = instructions[stepIndex];
    const stepNumber = stepIndex + 1;
    const totalSteps = instructions.length;
    const recipe = context.selectedRecipe!;

    const options = [];
    if (stepIndex < totalSteps - 1) options.push('next step');
    if (stepIndex > 0) options.push('previous step');
    options.push('view ingredients', 'exit cooking');

    const progressBar = '🟩'.repeat(stepNumber) + '⬜'.repeat(totalSteps - stepNumber);
    
    return this.createMessage(
      `🍳 ${recipe.name} - Cooking Guide\n\n📍 Step ${stepNumber} of ${totalSteps}\n${progressBar}\n\n${step}\n\n💡 Take your time and follow each step carefully!`,
      { 
        recipe: recipe,
        step: stepIndex, 
        totalSteps, 
        instruction: step,
        progress: (stepNumber / totalSteps) * 100
      },
      options
    );
  }

  private isExitCommand(input: string): boolean {
    return ['exit', 'exit cooking', 'stop cooking', 'quit', 'done', 'finish'].includes(input);
  }

  private isStartStepCommand(input: string): boolean {
    return ['start step 1', 'start cooking', 'begin step 1', 'back to cooking'].includes(input);
  }

  private isViewIngredientsCommand(input: string): boolean {
    return ['view ingredients', 'show ingredients', 'ingredients', 'ingredient list'].includes(input);
  }

  private isNextStepCommand(input: string): boolean {
    return ['next', 'next step', 'continue', 'proceed'].includes(input);
  }

  private isPreviousStepCommand(input: string): boolean {
    return ['previous', 'previous step', 'back', 'go back'].includes(input);
  }


  private isStepNumberCommand(input: string): boolean {
    return /^step \d+$/.test(input) || /^\d+$/.test(input);
  }

  private parseStepNumber(input: string): number {
    const match = input.match(/\d+/);
    return match ? parseInt(match[0]) : -1;
  }
}