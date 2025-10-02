import { Logger } from '../utils/Logger';

Logger.transports.forEach(transport => {
  transport.silent = true;
});

process.env.NODE_ENV = 'test';
process.env.LOG_LEVEL = 'error';