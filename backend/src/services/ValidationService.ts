import Joi from 'joi';

export interface ChatMessageValidation {
  userId: string;
  message: string;
}

export class ValidationService {
  private static readonly chatMessageSchema = Joi.object({
    userId: Joi.string().uuid().required(),
    message: Joi.string().min(0).max(500).required()
  });

  private static readonly ingredientSchema = Joi.string()
    .min(2)
    .max(30)
    .pattern(/^[a-zA-Z\s]+$/)
    .required();

  static validateChatMessage(data: unknown): ChatMessageValidation {
    const { error, value } = this.chatMessageSchema.validate(data);
    
    if (error) {
      throw new Error(`Validation error: ${error.details[0]?.message}`);
    }
    
    return value;
  }

  static validateIngredient(ingredient: unknown): string {
    const { error, value } = this.ingredientSchema.validate(ingredient);
    
    if (error) {
      throw new Error(`Invalid ingredient: ${error.details[0]?.message}`);
    }
    
    return value;
  }

  static isValidUUID(uuid: string): boolean {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(uuid);
  }

  static sanitizeMessage(message: string): string {
    return message.trim().substring(0, 500);
  }

  static sanitizeIngredient(ingredient: string): string {
    return ingredient.toLowerCase().trim().replace(/[^a-z\s]/g, '');
  }
}