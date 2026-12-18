import { Router} from 'express';
import { likeVideo , unlikeVideo, likedVideos, likes} from '../controllers/likes.controller.js';
import jwt from 'jsonwebtoken';

const router = Router();

router.post('/:videoId', likeVideo);
router.delete('/:videoId', unlikeVideo);
// router.get('/:userId/likedVideos', verifyJWT, likedVideos);
router.get('/:videoId/likes', likes);

export default router;