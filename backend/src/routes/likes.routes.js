import { Router} from 'express';
import { likeVideo , unlikeVideo, likedVideos, likes} from '../controllers/likes.controller.js';
import { verifyJWT } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/:videoId', verifyJWT, likeVideo);
router.delete('/:videoId', verifyJWT, unlikeVideo);
router.get('/likedVideos', verifyJWT, likedVideos);
router.get('/:videoId/likes', likes);

export default router;