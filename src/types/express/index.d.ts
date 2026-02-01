declare namespace Express {
  export interface Response {
    success(data: any, code?: number, meta?: any): Response;
    error(error: any, code?: number, meta?: any): Response;
  }
  interface Request {
    user?: {
      id: string;
      email: string;
      roles: string[];
      permissions?: string[];
    };
  }
}
