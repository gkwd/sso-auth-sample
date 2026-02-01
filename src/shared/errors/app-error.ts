class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;
  public readonly message: string;

  constructor(statusCode: number, message: string, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.message = message;
    this.name = 'AppError';
    Error.captureStackTrace(this, this.constructor);
  }
}

export default AppError;
