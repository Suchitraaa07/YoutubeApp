import { asyncHandler } from "../utils/asyncHandler.js";
import { Comments } from "../models/comments.models.js";
import { Video } from "../models/video.models.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const addComment = asyncHandler( async (req, res) => {

    const userId = req.user._id;
    const {videoId} = req.params;
    const {comment} = req.body
    
    const existingvideo = await Video.findById(videoId);
    if(!existingvideo) {
        return res.status(404).json(
            new ApiResponse(404, "Video not found")
        )
    }
    if(!comment) {
        return res.status(400).json(
            new ApiResponse(400, "No comment")
        )
    }
    const commentDoc = await Comments.create(
        {
           user: userId,
           video: videoId,
           comment: comment
        }
    )
    if(commentDoc) {
        return res.status(201).json(
        new ApiResponse(201, commentDoc, "Comment posted successfully!")
        );
    }

});

const getComments = asyncHandler( async (req, res) => {

    const {videoId} = req.params;
    const existingvideo = await Video.findById(videoId);
    if(!existingvideo) {
        return res.status(404).json(
            new ApiResponse(404, "Video not found")
        )
    }
    const comments = await Comments.find(
        {
            video : videoId
        }
    ).populate("user", "username fullName avatar")
    if (comments) {
        return res.status(200).json(
            new ApiResponse(200, comments, "All comments fetched successfully")
        )
    }
});

const deleteComment = asyncHandler( async (req, res) => {
    const userId = req.user._id;
    const {commentId} = req.params;

    const existingcomment = await Comments.findById(commentId);
    if(!existingcomment) {
        return res.status(404).json(
            new ApiResponse(404, "Comment not found")
        )
    } else {
        if (existingcomment.user.equals(userId))
        {const deletecomment = await Comments.findByIdAndDelete(commentId);
        return res.status(200).json(
            new ApiResponse(200, "Comment deleted")
        )} else {
            return res.status(403).json(
            new ApiResponse(403, "Not your comment to delete")
        )
        }
    }

});

export { addComment, getComments, deleteComment};
