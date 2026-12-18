import { asyncHandler } from "../utils/asyncHandler.js";
import { Like } from "../models/like.models.js";

const likeVideo = asyncHandler(async (req, res) => {
})

const unlikeVideo = asyncHandler(async (req, res) => {
})

const likedVideos = asyncHandler(async (req, res) => {
    const userId = req.user._id
    const likedVideos = await Like.find({user: userId}).populate("videos")

    return res.status(200).json(
        new ApiResponse(200, likedVideos, "Liked video successfully fetched")
    );
})

const likes = asyncHandler(async (req, res) => {
})

export {likeVideo, unlikeVideo, likedVideos, likes};