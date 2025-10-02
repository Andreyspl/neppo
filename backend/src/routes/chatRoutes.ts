import { Router, Request, Response } from 'express';
import { ChatBot } from '../core/ChatBot';
import { ValidationService } from '../services/ValidationService';
import { ErrorHandler } from '../utils/ErrorHandler';
import { Metrics } from '../utils/Metrics';
import { Logger } from '../utils/Logger';

const router = Router();
const chatBot = new ChatBot();

router.post('/message', ErrorHandler.asyncHandler(async (req: Request, res: Response) => {
  const startTime = Date.now();
  
  try {
    const { userId, message } = ValidationService.validateChatMessage(req.body);
    
    Logger.info('Processing chat message', { 
      userId, 
      messageLength: message.length,
      message: message.substring(0, 50),
      currentState: 'unknown'
    });
    
    const response = await chatBot.processMessage(userId, message);
    
    const duration = (Date.now() - startTime) / 1000;
    Metrics.observeHttpDuration(req.method, req.route.path, duration);
    Metrics.incrementChatMessages(response.state, true);
    
    Logger.info('Chat response', {
      userId,
      responseState: response.state,
      responseLength: response.message.length,
      hasData: !!response.data,
      optionsCount: response.options?.length || 0
    });
    
    res.json({
      success: true,
      data: response
    });
    
  } catch (error) {
    const duration = (Date.now() - startTime) / 1000;
    Metrics.observeHttpDuration(req.method, req.route.path, duration);
    Metrics.incrementChatMessages('error', false);
    
    throw error;
  }
}));

router.get('/session/:userId', ErrorHandler.asyncHandler(async (req: Request, res: Response) => {
  const userId = req.params.userId;
  
  if (!userId || !ValidationService.isValidUUID(userId)) {
    throw ErrorHandler.createError('Invalid user ID format', 400);
  }
  
  const session = chatBot.getSession(userId);
  
  res.json({
    success: true,
    data: session || null
  });
}));

router.delete('/session/:userId', ErrorHandler.asyncHandler(async (req: Request, res: Response) => {
  const userId = req.params.userId;
  
  if (!userId || !ValidationService.isValidUUID(userId)) {
    throw ErrorHandler.createError('Invalid user ID format', 400);
  }
  
  chatBot.resetSession(userId);
  
  Logger.info('Chat session reset', { userId });
  
  res.json({
    success: true,
    message: 'Session reset successfully'
  });
}));

export { router as chatRoutes };