import { Router} from 'express';
import { getSubscribers, subscribe } from '../controllers/subscription.controller.js';

const router = Router();

router.get('/:id', getSubscribers);
router.post('/:id', subscribe);

export default router;