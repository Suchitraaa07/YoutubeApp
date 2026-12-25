import { Subscription } from "../models/subscription.models.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const getSubscribers = asyncHandler(async (req, res) => {
    
    const {channelId} = req.params;

    const subscribers = await Subscription.find((
        {
        channel: channelId
        }
    )).populate("subscriber", "username fullName avatar")

    const subscriberDetails = subscribers.map((sub) => sub.subscriber);
    return res.status(200).json(
        new ApiResponse(200, subscriberDetails, "Subscribers fetched successfully."));
})

const subscribe = asyncHandler( async (req, res) => {

        const userId = req.user._id;
        const {channelId} = req.params;

        const addSubscriber = await Subscription.create(
            {
                subscriber: userId,
                channel: channelId
            }
        )
        if (addSubscriber) {
            return res.status(201).json(
            new ApiResponse(201, addSubscriber, "Subscribed successfully.")
            );
        }
    }
)

export { getSubscribers, subscribe };
