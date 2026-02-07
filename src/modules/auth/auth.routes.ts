import { authenticate } from '@middlewares/auth';
import { schemaValidate } from '@middlewares/validate';
import {
  login,
  logout,
  refresh,
  register,
} from '@modules/auth/auth.controller';
import { CreateUserSchema } from '@modules/users/users.schema';
import { Router } from 'express';

export const router = Router();

router.post(
  '/auth/register',
  schemaValidate({ body: CreateUserSchema }),
  register,
);
router.post('/auth/login', schemaValidate({ body: CreateUserSchema }), login);
router.post('/auth/refresh', refresh);
router.post('/auth/logout', authenticate, logout);

// router.post(
//   '/auth/forgot-password',
//   promisifiedCatcher(() => {}),
// );
// router.post(
//   '/auth/reset-password',
//   promisifiedCatcher(() => {}),
// );
// router.get(
//   '/auth/verify-email',
//   promisifiedCatcher(() => {}),
// );
// router.post(
//   '/auth/resend-verification',
//   promisifiedCatcher(() => {}),
// );
