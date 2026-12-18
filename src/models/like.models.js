import mongoose, {Schema} from 'mongoose';

const likeSchema = new Schema(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: "User"
        },

        videos: {
            type: Schema.Types.ObjectId,
            ref: "Video"
        }
    }, {timestamps: true}
)

export const Like = mongoose.model("Like", likeSchema);