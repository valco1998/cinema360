import Subscription from '../models/subscriptionModel.js';
// Create new subscription

const createSubscription = async (obj) => {
    const newSubscription = new Subscription(obj);
    return await newSubscription.save();
};

const getAllSubscriptions = async () => {
    return await Subscription.find().populate('memberId').populate('movieId');
};

const updateSubscriptionById = async (id, obj) => {
    return await Subscription.findByIdAndUpdate(id, obj, { new: true });
};

const deleteSubscriptionById = async (id) => {
    return await Subscription.findByIdAndDelete(id);
};

export default {

    createSubscription,
    getAllSubscriptions,
    updateSubscriptionById,
    deleteSubscriptionById
};