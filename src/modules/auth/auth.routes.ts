import { authenticate } from '@middlewares/auth';
import {
  login,
  logout,
  refresh,
  register,
} from '@modules/auth/auth.controller';
import { promisifiedCatcher } from '@utils/catcher';
import { Router } from 'express';

export const router = Router();

router.post('/auth/register', register);
router.post('/auth/login', login);
router.post('/auth/refresh', refresh);
router.post('/auth/logout', authenticate, logout);

// router.post('/auth/authorize', logout);
// router.post('/auth/authorize/approve', logout);
// router.post('/auth/authorize/exchange-token', logout);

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
