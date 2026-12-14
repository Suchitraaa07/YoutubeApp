import { Subscription } from "../models/subscription.models.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const getSubscribers = asyncHandler(async (req, res) => {
    
    const channelId = req.user._id; //_id gave the logged in user id
    const subscribers = await Subscription.find((
        {
        channel: channelId
        }
    )).populate("subscriber")

    return subscribers.map((sub) => {
        return sub.subscriber;

    })
})

const subscribe = asyncHandler( async (req, res) => {

    const subscribeTo = () => {
        
    }
})

export { getSubscribers, subscribe };

