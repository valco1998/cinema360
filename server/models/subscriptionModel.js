import mongoose from 'mongoose';
const subscriptionSchema = new mongoose.Schema({
  movieId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie', // ודא שהשם תואם לשם המודל
    required: true
  },
  memberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member', // ודא שהשם תואם לשם המודל
    required: true
  },
  dateWatched: {
    type: Date,
    required: true
  }
}, 
{ versionKey: false });

const Subscription = mongoose.model('Subscription', subscriptionSchema);

export default Subscription;
