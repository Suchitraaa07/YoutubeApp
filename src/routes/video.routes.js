import { Router } from 'express';
import { upload } from '../middlewares/multer.middleware.js';
import { publishVideo, getAllVideos, getVideoById, updateVideo, deleteVideo } from '../controllers/video.controller.js';

const router = Router();

router.post('/', upload.fields([{ name: 'video', maxCount: 1},
    {name: 'thumbnail', maxCount: 1}]), publishVideo);
router.get('/', getAllVideos);
router.get('/:id', getVideoById);
router.put('/:id', upload.fields([{ name: 'video', maxCount: 1},
    {name: 'thumbnail', maxCount: 1}
]), updateVideo);
router.delete('/:id', deleteVideo);

export default router;