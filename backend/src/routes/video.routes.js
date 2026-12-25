import { Router } from 'express';
import { upload } from '../middlewares/multer.middleware.js';
import { publishVideo, getAllVideos, getVideoById, updateVideo, deleteVideo } from '../controllers/video.controller.js';
import { verifyJWT } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/', verifyJWT, upload.fields([{ name: 'video', maxCount: 1},
    {name: 'thumbnail', maxCount: 1}]), publishVideo);
router.get('/', getAllVideos);
router.get('/:id', getVideoById);
router.put('/:id', verifyJWT, upload.fields([{ name: 'video', maxCount: 1},
    {name: 'thumbnail', maxCount: 1}
]), updateVideo);
router.delete('/:id', verifyJWT, deleteVideo);

export default router;
