import { Router} from 'express';
import { getSubscribers, subscribe } from '../controllers/subscription.controller.js';
import { verifyJWT } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/:channelId', verifyJWT, getSubscribers);
router.post('/:channelId', verifyJWT, subscribe);

export default router;