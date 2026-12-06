import { Router } from 'express';
import { upload } from '../middlewares/multer.middleware.js';
import { publishVideo, getAllVideos, getVideoById, updateVideo, deleteVideo } from '../controllers/video.controller.js';

const router = Router();

router.post('/', upload.single('video'), publishVideo);
router.get('/', getAllVideos);
router.get('/:id', getVideoById);
router.put('/:id', upload.single('video'), updateVideo);
router.delete('/:id', deleteVideo);

export default router;