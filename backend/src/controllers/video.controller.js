import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { Video } from "../models/video.models.js";

const publishVideo = asyncHandler(async (req, res) => {

    // 1. Get title and description from req.body
    const {title, description} = req.body;

    // 2. Get video file from req.file
    const videoFile = req.files.video?.[0];
    const thumbnailFile = req.files.thumbnail?.[0];

    // 3. Validate the inputs
    if (!title || !description || !videoFile || !thumbnailFile) {
        return res.status(400).json({ message: "All fields are required" });
    }

    // 4. Upload video to Cloudinary
    const uploadVideo = await uploadOnCloudinary(videoFile.path);
    const uploadThumbnail = await uploadOnCloudinary(thumbnailFile.path);

    if (!uploadVideo || !uploadThumbnail) {
    return res.status(500).json({ message: "Video or thumbnail upload failed" });
}

    // 5. Save video details in MongoDB
    const video = new Video({
        title,
        description,
        duration: uploadVideo.duration ,
        videoFile: uploadVideo.secure_url,
        thumbnail: uploadThumbnail.secure_url,
        owner: req.user._id
    });
    await video.save();

    // 6. Send response
    res.status(201).json({
        success: true,
        video
    });
});

const getAllVideos = asyncHandler(async (req, res) => {
    const videos = await Video.find();
    res.status(200).json({
        success: true,
        videos
    });
});

const getVideoById = asyncHandler(async (req, res) => {
    const videoId = req.params.id;
    const video = await Video.findById(videoId);    

    if (!video) {
        return res.status(404).json({ message: "Video not found" });
    }

    res.status(200).json({
        success: true,
        video
    });
});

const updateVideo = asyncHandler(async (req, res) => {
    const videoId = req.params.id;
    const { title, description } = req.body;
    const videoFile = req.files?.video?.[0];
    const thumbnailFile = req.files?.thumbnail?.[0];

    const video = await Video.findById(videoId);
    if (!video) {
        return res.status(404).json({ message: "Video not found" });
    }

    if (!video.owner?.equals(req.user._id)) {
        return res.status(403).json({ message: "You cannot update this video" });
    }

    // Update video details
    if (title !== undefined) video.title = title;
    if (description !== undefined) video.description = description;

    // If a new video file is uploaded, update the video URL
    if (videoFile) {
        const uploadVideo = await uploadOnCloudinary(videoFile.path);
        if (!uploadVideo) {
            return res.status(500).json({ message: "Video update failed" });
        }
        video.videoFile = uploadVideo.secure_url;
        video.duration = uploadVideo.duration;
    }
    if (thumbnailFile) {
        const uploadThumbnail = await uploadOnCloudinary(thumbnailFile.path);
        if (!uploadThumbnail) {
            return res.status(500).json({ message: "Thumbnail update failed" });
        }
        video.thumbnail = uploadThumbnail.secure_url;
    }

    await video.save();

    res.status(200).json({
        success: true,
        video
    });
});

const deleteVideo = asyncHandler(async (req, res) => {
    const videoId = req.params.id;

    const video = await Video.findById(videoId);
    if (!video) {
        return res.status(404).json({ message: "Video not found" });
    }

    if (!video.owner?.equals(req.user._id)) {
        return res.status(403).json({ message: "You cannot delete this video" });
    }

    await Video.findByIdAndDelete(videoId);

    res.status(200).json({
        success: true,
        message: "Video deleted successfully"
    });
});

export { publishVideo, getAllVideos, getVideoById, updateVideo, deleteVideo };
