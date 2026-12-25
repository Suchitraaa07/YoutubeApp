import { Router } from "express";
import { addVideo, deleteVideo, openPlaylist, createPlaylist} from '../controllers/playlist.controller.js';
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/:playListId/:videoId", verifyJWT, addVideo);
router.post("/", verifyJWT, createPlaylist);
router.delete("/:playListId/:videoId", verifyJWT, deleteVideo);
router.get("/:playListId", verifyJWT, openPlaylist);

export default router;