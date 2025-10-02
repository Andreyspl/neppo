import { StateMachine } from '../StateMachine';
import { ChatContext } from '../interfaces/State';

describe('StateMachine', () => {
  let stateMachine: StateMachine;
  let mockContext: ChatContext;

  beforeEach(() => {
    stateMachine = new StateMachine();
    mockContext = {
      messages: [],
      userId: 'test-user',
      shoppingList: []
    };
  });

  describe('initialization', () => {
    it('should start in greeting state', () => {
      expect(stateMachine.getCurrentState()).toBe('greeting');
    });
  });

  describe('processInput', () => {
    it('should process greeting input', async () => {
      const response = await stateMachine.processInput('hello', mockContext);
      
      expect(response.state).toBe('greeting');
      expect(response.message).toContain('Welcome to Recipe Finder');
      expect(response.options).toBeDefined();
    });

    it('should transition to recipe_display when ingredient provided', async () => {
      const response = await stateMachine.processInput('chicken', mockContext);
      
      expect(response.state).toBe('recipe_display');
      expect(response.message).toContain('chicken');
    });

    it('should throw error for invalid state', async () => {
      expect(() => {
        stateMachine.setState('invalid_state');
      }).toThrow('State invalid_state does not exist');
    });
  });

  describe('setState', () => {
    it('should set valid state', () => {
      stateMachine.setState('ingredient_selection');
      expect(stateMachine.getCurrentState()).toBe('ingredient_selection');
    });

    it('should throw error for invalid state', () => {
      expect(() => {
        stateMachine.setState('invalid');
      }).toThrow('State invalid does not exist');
    });
  });

  describe('reset', () => {
    it('should reset to greeting state', () => {
      stateMachine.setState('recipe_display');
      stateMachine.reset();
      expect(stateMachine.getCurrentState()).toBe('greeting');
    });
  });
});