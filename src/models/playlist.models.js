import mongoose, {Schema} from "mongoose";

const playlistSchema = new Schema(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        title: {
            type: String,
            required: true
        },
        videos: [
            {
                type: Schema.Types.ObjectId,
                ref: "Video"
            }
        ]
    }, {timestamps: true}
)

export const Playlist = mongoose.model("Playlist", playlistSchema);