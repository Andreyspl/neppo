import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { chatRoutes } from './routes/chatRoutes';
import { healthRoutes } from './routes/healthRoutes';
import { metricsMiddleware } from './middleware/metricsMiddleware';
import { ErrorHandler } from './utils/ErrorHandler';
import { Logger } from './utils/Logger';
import { ChatBot } from './core/ChatBot';
import { ValidationService } from './services/ValidationService';

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

const chatBot = new ChatBot();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(metricsMiddleware);

app.use('/api/chat', chatRoutes);
app.use('/', healthRoutes);

app.use('*', ErrorHandler.handle404);
app.use(ErrorHandler.handleError);

io.on('connection', (socket) => {
  Logger.info('User connected', { socketId: socket.id });

  socket.on('chat_message', async (data) => {
    try {
      const { userId, message } = ValidationService.validateChatMessage(data);
      const response = await chatBot.processMessage(userId, message);
      
      socket.emit('bot_response', {
        success: true,
        data: response
      });
    } catch (error) {
      Logger.error('Socket chat message error', { error, socketId: socket.id });
      socket.emit('bot_response', {
        success: false,
        error: 'Failed to process message'
      });
    }
  });

  socket.on('disconnect', () => {
    Logger.info('User disconnected', { socketId: socket.id });
  });
});

server.listen(PORT, () => {
  Logger.info(`Server running on port ${PORT}`);
});

process.on('unhandledRejection', (reason, promise) => {
  Logger.error('Unhandled Rejection', { reason, promise });
  process.exit(1);
});

process.on('uncaughtException', (error) => {
  Logger.error('Uncaught Exception', { error });
  process.exit(1);
});