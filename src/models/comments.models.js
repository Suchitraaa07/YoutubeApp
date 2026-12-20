import mongoose, {Schema} from "mongoose";

const commentsSchema = new Schema(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        video: {
            type: Schema.Types.ObjectId,
            ref: "Video",
            required: true
        },

        comment: {
            type: String,
            required: true
        }

    }, {timestamps: true}
)

export const Comments = mongoose.model("Comments", commentsSchema);