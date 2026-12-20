import {Router} from 'express';
import {addComment, getComments, deleteComment} from '../controllers/comments.controller.js';
import { verifyJWT } from '../middlewares/auth.middleware.js';

const router = Router();

router.post("/:videoId", verifyJWT, addComment);
router.get("/:videoId", getComments);
router.delete("/:commentId", verifyJWT, deleteComment);

export default router;