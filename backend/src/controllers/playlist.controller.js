import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Playlist } from "../models/playlist.models.js";

const addVideo = asyncHandler( async (req, res) => {
    
    const {videoId, playlistId} = req.params;
    const userId = req.user._id;
    
    const playlist = await Playlist.findById(playlistId);

    if(!playlist) {
        return res.status(404).json(
            new ApiResponse(404, "Playlist not found")
        )
    }
    if (!playlist.user.equals(userId)) {
        return res.status(401).json(
            new ApiResponse(401, "Not permitted")
        )
    }
    const alreadyAdded = playlist.videos.some(
    (id) => id.equals(videoId)
    );
    if (alreadyAdded) {
        return res.status(409).json(
            new ApiResponse(409, alreadyAdded,  "Video already added")
        )
    }
    playlist.videos.push(videoId);
    await playlist.save();
    return res.status(200).json(
            new ApiResponse(200, playlist, "Video added to playlist")
        )

})

const createPlaylist = asyncHandler( async (req, res) => {
    
    const userId = req.user._id;
    const {title} = req.body;
    if (!title) {
        return res.status(400).json(
            new ApiResponse(400, "Title not mentioned")
        )
    }
    const newPlaylist = await Playlist.create(
        {
            user: userId,
            title: title,
            videos: []
        }
    )
    if (newPlaylist) {
        return res.status(201).json(
            new ApiResponse(201,newPlaylist, "PlayList created.")
        )
    }
})

const openPlaylist = asyncHandler( async (req, res) => {

    const userId = req.user._id;
    const {playlistId} = req.params;

    const playlist = await Playlist.findById(playlistId);

    if(!playlist) {
        return res.status(404).json(
            new ApiResponse(404, "Playlist not found")
        )
    }
    if (!playlist.user.equals(userId)) {
        return res.status(401).json(
            new ApiResponse(401, "Not permitted")
        )
    }

    if(playlist){
    return res.status(200).json(
            new ApiResponse(200, playlist, "Playlist fetched successfully.")
        )
    }

})

const deleteVideo = asyncHandler( async (req, res) => {

    const userId = req.user._id;
    const {playlistId, videoId} = req.params;

    const playlist = await Playlist.findById(playlistId);

    if(!playlist) {
        return res.status(404).json(
            new ApiResponse(404, "Playlist not found")
        )
    }
    if (!playlist.user.equals(userId)) {
        return res.status(401).json(
            new ApiResponse(401, "Not permitted")
        )
    }

    const videoIndex = playlist.videos.findIndex(
        (id) => id.equals(videoId)
    );
    if(videoIndex === -1) {
        return res.status(404).json(
            new ApiResponse(404, "Video not found.")
        )
    }
    playlist.videos.pull(videoId);
    await playlist.save();

    return res.status(200).json(
        new ApiResponse(200,playlist, "Video removed.")
    )

})

export { addVideo, deleteVideo, openPlaylist, createPlaylist} 