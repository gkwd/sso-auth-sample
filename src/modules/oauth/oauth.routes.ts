import {
    authenticate,
    authorize,
    token,
    validate,
} from '@modules/oauth/oauth.controller';
import { Router } from 'express';

const router = Router();

router.get('/oauth/authorize', authorize);
router.post('/oauth/authenticate', authenticate);
router.post('/oauth/token', token);
router.post('/oauth/validate', validate);

export default router;
