import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Comments } from "../models/comments.models.js";
import { Video } from "../models/video.models.js";

const addVideo = asyncHandler( async (res, req) => {
    
    const videoId = req.params;
    const playListId = req.params;
    const userId = req.user._id;
    const {title} = req.body;
    
})

const createPlaylist = asyncHandler( async (res, req) => {

})

const openPlaylist = asyncHandler( async (res, req) => {

})

const deleteVideo = asyncHandler( async (res, req) => {

})

export { addVideo, deleteVideo, openPlaylist, createPlaylist} 