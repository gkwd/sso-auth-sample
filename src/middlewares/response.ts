import type { NextFunction, Request, Response } from 'express';

/**
 * @openapi
 * components:
 *   schemas:
 *     SuccessResponse:
 *       type: object
 *       description: Стандартный формат ответа при успехе
 *       required:
 *         - success
 *         - data
 *       properties:
 *         success:
 *           type: boolean
 *           description: Успешность операции
 *           example: true
 *         data:
 *           type: object
 *           description: Данные ответа
 *         meta:
 *           type: object
 *           description: Метаданные (пагинация и т.д.)
 *     ErrorResponse:
 *       type: object
 *       description: Стандартный формат ответа при ошибке
 *       required:
 *         - success
 *         - error
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         error:
 *           type: object
 *           required:
 *             - statusCode
 *             - message
 *             - name
 *           properties:
 *             statusCode:
 *               type: integer
 *               description: HTTP статус код
 *               example: 500
 *             message:
 *               type: string
 *               description: Описание ошибки
 *               example: "Internal server error"
 *             name:
 *               type: string
 *               description: Тип ошибки
 *               example: "InternalServerError"
 *         meta:
 *           type: object
 *           description: Дополнительные метаданные (опционально)
 *           nullable: true
 */
const responseWrapper = (req: Request, res: Response, next: NextFunction) => {
  // Custom success response method
  res.success = (data: any, code: number, meta?: any) =>
    res.status(code).json({
      success: true,
      data,
      meta,
    });

  // Custom error response method
  res.error = (error: any, code: number, meta?: any) =>
    res.status(code).json({
      success: false,
      error,
      meta,
    });

  next();
};

export default responseWrapper;
