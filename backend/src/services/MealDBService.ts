import axios, { AxiosInstance } from 'axios';
import { Recipe } from '../core/interfaces/State';
import { Logger } from '../utils/Logger';

interface MealDBMeal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strInstructions: string;
  [key: string]: string | undefined;
}

interface MealDBResponse {
  meals: MealDBMeal[] | null;
}

export class MealDBService {
  private client: AxiosInstance;
  private baseUrl: string;

  constructor() {
    this.baseUrl = process.env.MEAL_DB_API_URL || 'https://www.themealdb.com/api/json/v1/1';
    this.client = axios.create({
      baseURL: this.baseUrl,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    this.setupInterceptors();
  }

  async searchByIngredient(ingredient: string): Promise<Recipe[]> {
    try {
      const response = await this.client.get<MealDBResponse>(`/filter.php?i=${encodeURIComponent(ingredient)}`);
      
      if (!response.data.meals) {
        return [];
      }

      const detailedRecipes = await Promise.all(
        response.data.meals.slice(0, 5).map(meal => this.getRecipeDetails(meal.idMeal))
      );

      return detailedRecipes.filter(recipe => recipe !== null) as Recipe[];
    } catch (error) {
      Logger.error('Error searching recipes by ingredient', { ingredient, error });
      throw new Error('Failed to search recipes');
    }
  }

  async getRecipeDetails(mealId: string): Promise<Recipe | null> {
    try {
      const response = await this.client.get<MealDBResponse>(`/lookup.php?i=${mealId}`);
      
      if (!response.data.meals || response.data.meals.length === 0) {
        return null;
      }

      const meal = response.data.meals[0];
      if (!meal) {
        return null;
      }
      return this.transformMealToRecipe(meal);
    } catch (error) {
      Logger.error('Error getting recipe details', { mealId, error });
      return null;
    }
  }

  async getRandomRecipe(): Promise<Recipe | null> {
    try {
      const response = await this.client.get<MealDBResponse>('/random.php');
      
      if (!response.data.meals || response.data.meals.length === 0) {
        return null;
      }

      const meal = response.data.meals[0];
      if (!meal) {
        return null;
      }
      return this.transformMealToRecipe(meal);
    } catch (error) {
      Logger.error('Error getting random recipe', { error });
      return null;
    }
  }

  private transformMealToRecipe(meal: MealDBMeal): Recipe {
    const ingredients = this.extractIngredients(meal);
    const instructions = this.parseInstructions(meal.strInstructions);

    return {
      id: meal.idMeal,
      name: meal.strMeal,
      image: meal.strMealThumb,
      ingredients,
      instructions,
      category: meal.strCategory || undefined
    };
  }

  private extractIngredients(meal: MealDBMeal): string[] {
    const ingredients: string[] = [];
    
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      
      if (ingredient && ingredient.trim()) {
        const formattedIngredient = measure && measure.trim() 
          ? `${measure.trim()} ${ingredient.trim()}`
          : ingredient.trim();
        ingredients.push(formattedIngredient);
      }
    }
    
    return ingredients;
  }

  private parseInstructions(instructions: string): string[] {
    if (!instructions) return [];
    
    return instructions
      .split(/\r?\n/)
      .map(step => step.trim())
      .filter(step => step.length > 0)
      .map((step, index) => {
        const cleanStep = step.replace(/^\d+\.?\s*/, '');
        return cleanStep || `Step ${index + 1}`;
      });
  }

  private setupInterceptors(): void {
    this.client.interceptors.request.use(
      config => {
        Logger.info('MealDB API Request', { 
          url: config.url, 
          method: config.method?.toUpperCase() 
        });
        return config;
      },
      error => {
        Logger.error('MealDB API Request Error', { error });
        return Promise.reject(error);
      }
    );

    this.client.interceptors.response.use(
      response => {
        Logger.info('MealDB API Response', { 
          status: response.status,
          url: response.config.url 
        });
        return response;
      },
      error => {
        Logger.error('MealDB API Response Error', { 
          status: error.response?.status,
          url: error.config?.url,
          error: error.message 
        });
        return Promise.reject(error);
      }
    );
  }
}