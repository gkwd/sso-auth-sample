import AppError from './app-error';

/**
 * @openapi
 * components:
 *   responses:
 *     InternalServerError:
 *       description: Внутренняя ошибка сервера
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - success
 *               - error
 *             properties:
 *               success:
 *                 type: boolean
 *                 enum: [false]
 *               error:
 *                 type: object
 *                 properties:
 *                   statusCode:
 *                     type: integer
 *                     enum: [500]
 *                   message:
 *                     type: string
 *                     default: "Internal server error"
 *                   name:
 *                     type: string
 *                     enum: ["InternalServerError"]
 *               meta:
 *                 type: object
 *                 nullable: true
 *           examples:
 *             default:
 *               value:
 *                 success: false
 *                 error:
 *                   statusCode: 500
 *                   message: "Internal server error"
 *                   name: "InternalServerError"
 *             withMeta:
 *               value:
 *                 success: false
 *                 error:
 *                   statusCode: 500
 *                   message: "Database connection failed"
 *                   name: "InternalServerError"
 *                 meta:
 *                   retryAfter: 5000
 */
export class InternalServerError extends AppError {
  constructor(message = 'Internal server error') {
    super(500, message);
    this.name = 'InternalServerError';
  }
}

/**
 * @openapi
 * components:
 *   responses:
 *     NotImplementedError:
 *       description:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - success
 *               - error
 *             properties:
 *               success:
 *                 type: boolean
 *                 enum: [false]
 *               error:
 *                 type: object
 *                 properties:
 *                   statusCode:
 *                     type: integer
 *                     enum: [501]
 *                   message:
 *                     type: string
 *                     default: "Not Implemented Error"
 *                   name:
 *                     type: string
 *                     enum: ["NotImplementedError"]
 *               meta:
 *                 type: object
 *                 nullable: true
 *           example:
 *             success: false
 *             error:
 *               statusCode: 501
 *               message: "Not Implemented Error"
 *               name: "NotImplementedError"
 */
export class NotImplementedError extends AppError {
  constructor(message = 'Not implemented') {
    super(501, message);
    this.name = 'NotImplementedError';
  }
}

/**
 * @openapi
 * components:
 *   responses:
 *     BadGatewayError:
 *       description: Ошибка шлюза
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - success
 *               - error
 *             properties:
 *               success:
 *                 type: boolean
 *                 enum: [false]
 *               error:
 *                 type: object
 *                 properties:
 *                   statusCode:
 *                     type: integer
 *                     enum: [502]
 *                   message:
 *                     type: string
 *                     default: "Bad gateway"
 *                   name:
 *                     type: string
 *                     enum: ["BadGatewayError"]
 *               meta:
 *                 type: object
 *                 nullable: true
 *           example:
 *             success: false
 *             error:
 *               statusCode: 502
 *               message: "Bad gateway"
 *               name: "BadGatewayError"
 */
export class BadGatewayError extends AppError {
  constructor(message = 'Bad gateway') {
    super(502, message);
    this.name = 'BadGatewayError';
  }
}

/**
 * @openapi
 * components:
 *   responses:
 *     ServiceUnavailableError:
 *       description: Сервис недоступен
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - success
 *               - error
 *             properties:
 *               success:
 *                 type: boolean
 *                 enum: [false]
 *               error:
 *                 type: object
 *                 properties:
 *                   statusCode:
 *                     type: integer
 *                     enum: [503]
 *                   message:
 *                     type: string
 *                     default: "Service unavailable"
 *                   name:
 *                     type: string
 *                     enum: ["ServiceUnavailableError"]
 *               meta:
 *                 type: object
 *                 nullable: true
 *           example:
 *             success: false
 *             error:
 *               statusCode: 503
 *               message: "Service unavailable"
 *               name: "ServiceUnavailableError"
 */
export class ServiceUnavailableError extends AppError {
  constructor(message = 'Service unavailable') {
    super(503, message);
    this.name = 'ServiceUnavailableError';
  }
}

/**
 * @openapi
 * components:
 *   responses:
 *     GatewayTimeoutError:
 *       description: Таймаут шлюза
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - success
 *               - error
 *             properties:
 *               success:
 *                 type: boolean
 *                 enum: [false]
 *               error:
 *                 type: object
 *                 properties:
 *                   statusCode:
 *                     type: integer
 *                     enum: [504]
 *                   message:
 *                     type: string
 *                     default: "Gateway timeout"
 *                   name:
 *                     type: string
 *                     enum: ["GatewayTimeoutError"]
 *               meta:
 *                 type: object
 *                 nullable: true
 *           example:
 *             success: false
 *             error:
 *               statusCode: 504
 *               message: "Gateway timeout"
 *               name: "GatewayTimeoutError"
 */
export class GatewayTimeoutError extends AppError {
  constructor(message = 'Gateway timeout') {
    super(504, message);
    this.name = 'GatewayTimeoutError';
  }
}

/**
 * @openapi
 * components:
 *   responses:
 *     NotFoundError:
 *       description: Ресурс не найден
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - success
 *               - error
 *             properties:
 *               success:
 *                 type: boolean
 *                 enum: [false]
 *               error:
 *                 type: object
 *                 properties:
 *                   statusCode:
 *                     type: integer
 *                     enum: [404]
 *                   message:
 *                     type: string
 *                     default: "Resource not found"
 *                   name:
 *                     type: string
 *                     enum: ["NotFoundError"]
 *               meta:
 *                 type: object
 *                 nullable: true
 *           example:
 *             success: false
 *             error:
 *               statusCode: 404
 *               message: "Resource not found"
 *               name: "NotFoundError"
 */
export class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(404, message);
    this.name = 'NotFoundError';
  }
}

/**
 * @openapi
 * components:
 *   responses:
 *     ValidationError:
 *       description: Ошибка валидации данных
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - success
 *               - error
 *             properties:
 *               success:
 *                 type: boolean
 *                 enum: [false]
 *               error:
 *                 type: object
 *                 properties:
 *                   statusCode:
 *                     type: integer
 *                     enum: [400]
 *                   message:
 *                     type: string
 *                     default: "Validation failed"
 *                   name:
 *                     type: string
 *                     enum: ["ValidationError"]
 *               meta:
 *                 type: object
 *                 nullable: true
 *           example:
 *             success: false
 *             error:
 *               statusCode: 400
 *               message: "Validation failed"
 *               name: "ValidationError"
 */
export class ValidationError extends AppError {
  constructor(message = 'Validation failed') {
    super(400, message);
    this.name = 'ValidationError';
  }
}

/**
 * @openapi
 * components:
 *   responses:
 *     UnauthorizedError:
 *       description: Требуется аутентификация
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - success
 *               - error
 *             properties:
 *               success:
 *                 type: boolean
 *                 enum: [false]
 *               error:
 *                 type: object
 *                 properties:
 *                   statusCode:
 *                     type: integer
 *                     enum: [401]
 *                   message:
 *                     type: string
 *                     default: "Unauthorized"
 *                   name:
 *                     type: string
 *                     enum: ["UnauthorizedError"]
 *               meta:
 *                 type: object
 *                 nullable: true
 *           example:
 *             success: false
 *             error:
 *               statusCode: 401
 *               message: "Unauthorized"
 *               name: "UnauthorizedError"
 */
export class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    super(401, message);
    this.name = 'UnauthorizedError';
  }
}

/**
 * @openapi
 * components:
 *   responses:
 *     PaymentRequiredError:
 *       description: Требуется оплата
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - success
 *               - error
 *             properties:
 *               success:
 *                 type: boolean
 *                 enum: [false]
 *               error:
 *                 type: object
 *                 properties:
 *                   statusCode:
 *                     type: integer
 *                     enum: [402]
 *                   message:
 *                     type: string
 *                     default: "Payment required"
 *                   name:
 *                     type: string
 *                     enum: ["PaymentRequiredError"]
 *               meta:
 *                 type: object
 *                 nullable: true
 *           example:
 *             success: false
 *             error:
 *               statusCode: 402
 *               message: "Payment required"
 *               name: "PaymentRequiredError"
 */
export class PaymentRequiredError extends AppError {
  constructor(message = 'Payment required') {
    super(402, message);
    this.name = 'PaymentRequiredError';
  }
}

/**
 * @openapi
 * components:
 *   responses:
 *     ForbiddenError:
 *       description: Доступ запрещен
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - success
 *               - error
 *             properties:
 *               success:
 *                 type: boolean
 *                 enum: [false]
 *               error:
 *                 type: object
 *                 properties:
 *                   statusCode:
 *                     type: integer
 *                     enum: [403]
 *                   message:
 *                     type: string
 *                     default: "Forbidden"
 *                   name:
 *                     type: string
 *                     enum: ["ForbiddenError"]
 *               meta:
 *                 type: object
 *                 nullable: true
 *           example:
 *             success: false
 *             error:
 *               statusCode: 403
 *               message: "Forbidden"
 *               name: "ForbiddenError"
 */
export class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super(403, message);
    this.name = 'ForbiddenError';
  }
}

/**
 * @openapi
 * components:
 *   responses:
 *     ConflictError:
 *       description: Конфликт данных
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - success
 *               - error
 *             properties:
 *               success:
 *                 type: boolean
 *                 enum: [false]
 *               error:
 *                 type: object
 *                 properties:
 *                   statusCode:
 *                     type: integer
 *                     enum: [409]
 *                   message:
 *                     type: string
 *                     default: "Conflict"
 *                   name:
 *                     type: string
 *                     enum: ["ConflictError"]
 *               meta:
 *                 type: object
 *                 nullable: true
 *           example:
 *             success: false
 *             error:
 *               statusCode: 409
 *               message: "Conflict"
 *               name: "ConflictError"
 */
export class ConflictError extends AppError {
  constructor(message = 'Conflict') {
    super(409, message);
    this.name = 'ConflictError';
  }
}

/**
 * @openapi
 * components:
 *   responses:
 *     TooManyRequestsError:
 *       description: Превышен лимит запросов
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - success
 *               - error
 *             properties:
 *               success:
 *                 type: boolean
 *                 enum: [false]
 *               error:
 *                 type: object
 *                 properties:
 *                   statusCode:
 *                     type: integer
 *                     enum: [429]
 *                   message:
 *                     type: string
 *                     default: "Too many requests"
 *                   name:
 *                     type: string
 *                     enum: ["TooManyRequestsError"]
 *               meta:
 *                 type: object
 *                 nullable: true
 *           example:
 *             success: false
 *             error:
 *               statusCode: 429
 *               message: "Too many requests"
 *               name: "TooManyRequestsError"
 */
export class TooManyRequestsError extends AppError {
  constructor(message = 'Too many requests') {
    super(429, message);
    this.name = 'TooManyRequestsError';
  }
}
