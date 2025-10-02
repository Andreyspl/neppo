import { ValidationService } from '../ValidationService';

describe('ValidationService', () => {
  describe('validateChatMessage', () => {
    it('should validate correct chat message', () => {
      const validData = {
        userId: '123e4567-e89b-12d3-a456-426614174000',
        message: 'Hello world'
      };

      const result = ValidationService.validateChatMessage(validData);

      expect(result.userId).toBe(validData.userId);
      expect(result.message).toBe(validData.message);
    });

    it('should throw error for invalid UUID', () => {
      const invalidData = {
        userId: 'invalid-uuid',
        message: 'Hello world'
      };

      expect(() => {
        ValidationService.validateChatMessage(invalidData);
      }).toThrow('Validation error');
    });

    it('should allow empty message', () => {
      const validData = {
        userId: '123e4567-e89b-12d3-a456-426614174000',
        message: ''
      };

      expect(() => {
        ValidationService.validateChatMessage(validData);
      }).not.toThrow();
    });

    it('should throw error for message too long', () => {
      const invalidData = {
        userId: '123e4567-e89b-12d3-a456-426614174000',
        message: 'a'.repeat(501)
      };

      expect(() => {
        ValidationService.validateChatMessage(invalidData);
      }).toThrow('Validation error');
    });
  });

  describe('validateIngredient', () => {
    it('should validate correct ingredient', () => {
      const result = ValidationService.validateIngredient('chicken');
      expect(result).toBe('chicken');
    });

    it('should throw error for short ingredient', () => {
      expect(() => {
        ValidationService.validateIngredient('a');
      }).toThrow('Invalid ingredient');
    });

    it('should throw error for ingredient with numbers', () => {
      expect(() => {
        ValidationService.validateIngredient('chicken123');
      }).toThrow('Invalid ingredient');
    });
  });

  describe('isValidUUID', () => {
    it('should return true for valid UUID', () => {
      const result = ValidationService.isValidUUID('123e4567-e89b-12d3-a456-426614174000');
      expect(result).toBe(true);
    });

    it('should return false for invalid UUID', () => {
      const result = ValidationService.isValidUUID('invalid-uuid');
      expect(result).toBe(false);
    });
  });

  describe('sanitizeMessage', () => {
    it('should trim and limit message length', () => {
      const longMessage = '  ' + 'a'.repeat(600) + '  ';
      const result = ValidationService.sanitizeMessage(longMessage);
      
      expect(result.length).toBe(500);
      expect(result.startsWith(' ')).toBe(false);
    });
  });

  describe('sanitizeIngredient', () => {
    it('should lowercase, trim and remove non-alpha characters', () => {
      const result = ValidationService.sanitizeIngredient('  Chicken123!  ');
      expect(result).toBe('chicken');
    });
  });
});