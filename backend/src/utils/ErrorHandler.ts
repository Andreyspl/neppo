import { Request, Response, NextFunction } from 'express';
import { Logger } from './Logger';

export interface AppError extends Error {
  statusCode: number;
  isOperational: boolean;
}

export class ErrorHandler {
  static createError(message: string, statusCode: number = 500): AppError {
    const error = new Error(message) as AppError;
    error.statusCode = statusCode;
    error.isOperational = true;
    return error;
  }

  static handleError(
    error: AppError,
    req: Request,
    res: Response,
    next: NextFunction
  ): void {
    const { statusCode = 500, message } = error;

    Logger.error('Application Error', {
      error: message,
      stack: error.stack,
      url: req.url,
      method: req.method,
      statusCode
    });

    if (res.headersSent) {
      return next(error);
    }

    res.status(statusCode).json({
      success: false,
      message: this.getErrorMessage(statusCode, message),
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    });
  }

  static handle404(req: Request, res: Response): void {
    res.status(404).json({
      success: false,
      message: 'Resource not found'
    });
  }

  private static getErrorMessage(statusCode: number, message: string): string {
    if (statusCode >= 500) {
      return process.env.NODE_ENV === 'production' 
        ? 'Internal server error' 
        : message;
    }
    return message;
  }

  static asyncHandler(
    fn: (req: Request, res: Response, next: NextFunction) => Promise<void>
  ) {
    return (req: Request, res: Response, next: NextFunction): void => {
      fn(req, res, next).catch(next);
    };
  }
}