import { authenticate } from '@middlewares/auth';
import { schemaValidate } from '@middlewares/validate';
import {
  login,
  logout,
  refresh,
  register,
} from '@modules/auth/auth.controller';
import { createUserSchema } from '@modules/users/users.schema';
import { promisifiedCatcher } from '@utils/catcher';
import { Router } from 'express';

export const router = Router();

router.post(
  '/auth/register',
  schemaValidate({ body: createUserSchema }),
  register,
);
router.post('/auth/login', schemaValidate({ body: createUserSchema }), login);
router.post('/auth/refresh', refresh);
router.post('/auth/logout', authenticate, logout);

router.post(
  '/auth/forgot-password',
  promisifiedCatcher(() => {}),
);
router.post(
  '/auth/reset-password',
  promisifiedCatcher(() => {}),
);
router.get(
  '/auth/verify-email',
  promisifiedCatcher(() => {}),
);
router.post(
  '/auth/resend-verification',
  promisifiedCatcher(() => {}),
);
