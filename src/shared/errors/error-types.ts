import AppError from './app-error';

export class InternalServerError extends AppError {
  constructor(message = 'Internal server error') {
    super(500, message);
    this.name = "InternalServerError"
  }
}

export class NotImplementedError extends AppError {
  constructor(message = 'Not implemented') {
    super(501, message);
    this.name = "NotImplementedError"
  }
}

export class BadGatewayError extends AppError {
  constructor(message = 'Bad gateway') {
    super(502, message);
    this.name = "BadGatewayError"
  }
}

export class ServiceUnavailableError extends AppError {
  constructor(message = 'Service unavailable') {
    super(503, message);
    this.name = "ServiceUnavailableError"
  }
}

export class GatewayTimeoutError extends AppError {
  constructor(message = 'Gateway timeout') {
    super(504, message);
    this.name = "GatewayTimeoutError"
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(404, message);
    this.name = "NotFoundError"
  }
}

export class ValidationError extends AppError {
  constructor(message = 'Validation failed') {
    super(400, message);
    this.name = "ValidationError"
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    super(401, message);
    this.name = "UnauthorizedError"
  }
}

export class PaymentRequiredError extends AppError {
  constructor(message = 'Payment required') {
    super(402, message);
    this.name = "PaymentRequiredError";
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super(403, message);
    this.name = "ForbiddenError";
  }
}

export class ConflictError extends AppError {
  constructor(message = 'Conflict') {
    super(409, message);
    this.name = "ConflictError";
  }
}

export class TooManyRequestsError extends AppError {
  constructor(message = 'Too many requests') {
    super(429, message);
    this.name = "TooManyRequestsError";
  }
}
