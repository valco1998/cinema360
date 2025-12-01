import express from 'express';
import subscriptionService from '../services/subscriptionServices.js';
import Member from '../models/membersModel.js';
import Movie from '../models/moviesModel.js';
import mongoose from 'mongoose'; // Import mongoose

const router = express.Router();

// Create a new subscription
router.post('/', async (req, res) => {
  console.log('request.body :', req.body);
  try {
    let { memberId, movieId, dateWatched } = req.body;

    // בדיקת תקינות לפני המרה ל־ObjectId
    if (!memberId || !mongoose.Types.ObjectId.isValid(memberId)) {
      return res.status(400).json({ message: 'Invalid or missing memberId' });
    }
    if (!movieId || !mongoose.Types.ObjectId.isValid(movieId)) {
      return res.status(400).json({ message: 'Invalid or missing movieId' });
    }
    if (!dateWatched) {
      return res.status(400).json({ message: 'Missing dateWatched' });
    }

    // המרה בטוחה אחרי בדיקה
    memberId = new mongoose.Types.ObjectId(memberId);
    movieId = new mongoose.Types.ObjectId(movieId);

    const member = await Member.findById(memberId);
    if (!member) {
      return res.status(404).json({ message: 'Member not found' });
    }

    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    const subscriptionObj = { memberId, movieId, dateWatched };
    const newSubscription = await subscriptionService.createSubscription(subscriptionObj);
    res.status(201).json(newSubscription);
  } catch (error) {
    console.error('Error adding subscription:', error.message);
    res.status(500).json({ message: 'Error adding subscription: ' + error.message });
  }
});

// Get all subscriptions
router.get('/', async (req, res) => {
  try {
    const subscriptions = await subscriptionService.getAllSubscriptions();
    res.status(200).json(subscriptions);
  } catch (error) {
    console.error('Error fetching subscriptions:', error.message);
    res.status(500).json({ message: 'Error fetching subscriptions: ' + error.message });
  }
});

// Update a subscription by ID
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedSubscription = await subscriptionService.updateSubscriptionById(id, updates);
    if (!updatedSubscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    res.status(200).json(updatedSubscription);
  } catch (error) {
    console.error('Error updating subscription:', error.message);
    res.status(500).json({ message: 'Error updating subscription: ' + error.message });
  }
});

// Delete a subscription by ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const deletedSubscription = await subscriptionService.deleteSubscriptionById(id);
    if (!deletedSubscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    res.status(200).json({ message: 'Subscription deleted successfully' });
  } catch (error) {
    console.error('Error deleting subscription:', error.message);
    res.status(500).json({ message: 'Error deleting subscription: ' + error.message });
  }
});

export default router;
