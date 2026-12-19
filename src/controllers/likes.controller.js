import { asyncHandler } from "../utils/asyncHandler.js";
import { Like } from "../models/like.models.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const likeVideo = asyncHandler(async (req, res) => {

    const {videoId }= req.params;
    const userId = req.user._id;

    const existingLike = await Like.findOne(
        {
            user : userId,
            video: videoId
        }
    )
    if (existingLike) {
        return res.status(409).json(
        new ApiResponse(409, existingLike, "Already Liked!")
        );
    } else {
        const like = await Like.create(
        {
            user : userId,
            video: videoId
        })
        return res.status(201).json(
        new ApiResponse(201, like, "Liked the video successfully.")
        );
    
    }
})

const unlikeVideo = asyncHandler(async (req, res) => {
    const {videoId }= req.params;
    const userId = req.user._id;

    const existingLike = await Like.findOne(
        {
            user : userId,
            video: videoId
        }
    )
    if (existingLike) {
        const deleteLike = await Like.findByIdAndDelete(existingLike._id);
        return res.status(200).json(
        new ApiResponse(200, deleteLike, "Unliked video successfully")
        );
    
    } else {
        return res.status(404).json(
        new ApiResponse(404, "No such Liked Video found.")
        );
    
    }
})

const likedVideos = asyncHandler(async (req, res) => {
    const userId = req.user._id
    const likedVideos = await Like.find({user: userId}).populate("video")

    return res.status(200).json(
        new ApiResponse(200, likedVideos, "Liked video successfully fetched")
    );
})

const likes = asyncHandler(async (req, res) => {
    const {videoId} = req.params;
    const count = await Like.countDocuments( {video: videoId})
    if (count) {
        return res.status(200).json(
            new ApiResponse(200, count, "Number of likes fetched successfully!")
        )
    }
})

export {likeVideo, unlikeVideo, likedVideos, likes};