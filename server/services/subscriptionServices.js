import Subscription from '../models/subscriptionModel.js';

export const createSubscription = async (obj) => {
  const newSubscription = new Subscription(obj);
  return await newSubscription.save();
};

export const getAllSubscriptions = async () => {
  return await Subscription.find().populate('memberId').populate('movieId');
};

export const updateSubscriptionById = async (id, obj) => {
  return await Subscription.findByIdAndUpdate(id, obj, { new: true });
};

export const deleteSubscriptionById = async (id) => {
  return await Subscription.findByIdAndDelete(id);
};
export default {
    deleteSubscriptionById,
    updateSubscriptionById,
    getAllSubscriptions,
    createSubscription
  };