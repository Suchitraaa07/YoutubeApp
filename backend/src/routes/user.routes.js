import { Router } from "express";
import { registerUser , loginUser, logoutUser, getUser} from "../controllers/user.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/register").post(
    upload.fields([
        { name: "avatar", maxCount: 1 },
        { name: "coverImage", maxCount: 1 }
    ]),
    registerUser
);

router.post("/login", upload.none(), loginUser);
router.post("/logout", upload.none(), logoutUser);
router.post("/getuser", verifyJWT, upload.none(), getUser);

export default router;