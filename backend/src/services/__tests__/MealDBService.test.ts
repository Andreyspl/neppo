import axios from 'axios';
import { MealDBService } from '../MealDBService';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('MealDBService', () => {
  let service: MealDBService;
  let mockAxiosInstance: any;

  beforeEach(() => {
    mockAxiosInstance = {
      get: jest.fn(),
      interceptors: {
        request: { use: jest.fn() },
        response: { use: jest.fn() }
      }
    };
    
    mockedAxios.create.mockReturnValue(mockAxiosInstance);
    service = new MealDBService();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('searchByIngredient', () => {
    it('should return recipes when API returns meals', async () => {
      const mockMeals = {
        meals: [
          {
            idMeal: '1',
            strMeal: 'Test Recipe',
            strMealThumb: 'test-image.jpg',
            strInstructions: 'Step 1\nStep 2',
            strIngredient1: 'Chicken',
            strMeasure1: '500g'
          }
        ]
      };

      mockAxiosInstance.get
        .mockResolvedValueOnce({ data: mockMeals })
        .mockResolvedValueOnce({ data: mockMeals });

      const recipes = await service.searchByIngredient('chicken');

      expect(recipes).toHaveLength(1);
      expect(recipes[0]?.name).toBe('Test Recipe');
      expect(recipes[0]?.ingredients).toContain('500g Chicken');
    });

    it('should return empty array when no meals found', async () => {
      mockAxiosInstance.get.mockResolvedValue({ data: { meals: null } });

      const recipes = await service.searchByIngredient('nonexistent');

      expect(recipes).toEqual([]);
    });

    it('should throw error when API fails', async () => {
      mockAxiosInstance.get.mockRejectedValue(new Error('API Error'));

      await expect(service.searchByIngredient('chicken')).rejects.toThrow(
        'Failed to search recipes'
      );
    });
  });

  describe('getRecipeDetails', () => {
    it('should return recipe details', async () => {
      const mockMeal = {
        meals: [
          {
            idMeal: '1',
            strMeal: 'Test Recipe',
            strMealThumb: 'test-image.jpg',
            strInstructions: 'Step 1\nStep 2',
            strIngredient1: 'Chicken',
            strMeasure1: '500g'
          }
        ]
      };

      mockAxiosInstance.get.mockResolvedValue({ data: mockMeal });

      const recipe = await service.getRecipeDetails('1');

      expect(recipe).toBeDefined();
      expect(recipe?.name).toBe('Test Recipe');
      expect(recipe?.instructions).toHaveLength(2);
    });

    it('should return null when meal not found', async () => {
      mockAxiosInstance.get.mockResolvedValue({ data: { meals: null } });

      const recipe = await service.getRecipeDetails('999');

      expect(recipe).toBeNull();
    });
  });
});