export type Language = 'en' | 'pt';

interface Messages {
  greeting: string;
  ingredientPrompt: string;
  searchingRecipes: string;
  recipesFound: string;
  selectRecipe: string;
  recipeDetails: string;
  startCooking: string;
  addToList: string;
  viewList: string;
  backToRecipes: string;
  newSearch: string;
  cookingStep: string;
  congratulations: string;
  noRecipesFound: string;
  ingredientOptions: string[];
  commonCommands: {
    back: string;
    next: string;
    previous: string;
    repeat: string;
    finish: string;
  };
}

const messages: Record<Language, Messages> = {
  en: {
    greeting: "👋 Welcome to Recipe Finder! I'll help you discover delicious recipes based on ingredients you have. What ingredient would you like to cook with?",
    ingredientPrompt: "Please tell me what ingredient you'd like to cook with today:",
    searchingRecipes: "Great choice! Searching for delicious {ingredient} recipes...",
    recipesFound: "Found {count} amazing recipes with {ingredient}! Select one by typing its number:",
    selectRecipe: "Which recipe would you like to see? Type the number:",
    recipeDetails: "Here are the details for {recipe}:",
    startCooking: "Let's start cooking {recipe}! I'll guide you step by step.",
    addToList: "Added ingredients to your shopping list! You now have {count} items.",
    viewList: "Your shopping list: {items}",
    backToRecipes: "Here are the recipes with {ingredient}:",
    newSearch: "What ingredient would you like to search for?",
    cookingStep: "Step {current} of {total}: {instruction}",
    congratulations: "🎉 Congratulations! You've completed cooking {recipe}! Enjoy your meal!",
    noRecipesFound: "Sorry, I couldn't find any recipes with {ingredient}. Try a different ingredient:",
    ingredientOptions: ['chicken', 'beef', 'pasta', 'rice', 'salmon', 'pork', 'vegetables'],
    commonCommands: {
      back: 'back',
      next: 'next',
      previous: 'previous', 
      repeat: 'repeat',
      finish: 'finish'
    }
  },
  pt: {
    greeting: "👋 Bem-vindo ao Recipe Finder! Vou te ajudar a descobrir receitas deliciosas baseadas nos ingredientes que você tem. Com qual ingrediente gostaria de cozinhar?",
    ingredientPrompt: "Por favor, me diga com qual ingrediente gostaria de cozinhar hoje:",
    searchingRecipes: "Ótima escolha! Procurando receitas deliciosas com {ingredient}...",
    recipesFound: "Encontrei {count} receitas incríveis com {ingredient}! Selecione uma digitando o número:",
    selectRecipe: "Qual receita gostaria de ver? Digite o número:",
    recipeDetails: "Aqui estão os detalhes da receita {recipe}:",
    startCooking: "Vamos começar a cozinhar {recipe}! Vou te guiar passo a passo.",
    addToList: "Ingredientes adicionados à sua lista de compras! Agora você tem {count} itens.",
    viewList: "Sua lista de compras: {items}",
    backToRecipes: "Aqui estão as receitas com {ingredient}:",
    newSearch: "Qual ingrediente gostaria de pesquisar?",
    cookingStep: "Passo {current} de {total}: {instruction}",
    congratulations: "🎉 Parabéns! Você terminou de cozinhar {recipe}! Bom apetite!",
    noRecipesFound: "Desculpe, não encontrei receitas com {ingredient}. Tente um ingrediente diferente:",
    ingredientOptions: ['frango', 'carne', 'massa', 'arroz', 'salmão', 'porco', 'vegetais'],
    commonCommands: {
      back: 'voltar',
      next: 'próximo',
      previous: 'anterior',
      repeat: 'repetir', 
      finish: 'terminar'
    }
  }
};

export class I18n {
  static getMessage(key: keyof Messages, lang: Language = 'en'): any {
    return messages[lang][key];
  }

  static getNestedMessage(path: string, lang: Language = 'en'): string {
    const keys = path.split('.');
    let result: any = messages[lang];
    
    for (const key of keys) {
      result = result[key];
      if (!result) break;
    }
    
    return result || '';
  }

  static formatMessage(template: string, params: Record<string, any>): string {
    return template.replace(/\{(\w+)\}/g, (match, key) => {
      return params[key]?.toString() || match;
    });
  }

  static detectLanguage(input: string): Language {
    const portugueseWords = ['oi', 'olá', 'bom dia', 'boa tarde', 'boa noite', 'obrigado', 'obrigada', 'sim', 'não', 'frango', 'carne', 'massa', 'arroz'];
    const lowerInput = input.toLowerCase();
    
    for (const word of portugueseWords) {
      if (lowerInput.includes(word)) {
        return 'pt';
      }
    }
    
    return 'en';
  }
}