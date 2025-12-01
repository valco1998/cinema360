import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import userModel from './models/userModel.js';
import membersModel from './models/membersModel.js';
import moviesController from './controllers/moviesController.js';
import usersController from './controllers/usersController.js';
import membersController from './controllers/membersControllers.js';
import subscriptionController from './controllers/subscriptionControllers.js';
import getAllUsers from './services/usersServices.js';
import getAllMembers from './services/membersServices.js';
import getAllSubscriptions from './services/subscriptionServices.js';
import Movie from './models/moviesModel.js';
import Member from './models/membersModel.js';
import dotenv from 'dotenv';
dotenv.config();

connectDB();
mongoose.connect(process.env.MONGO_URI)

const app = express();
const PORT = 1500;

app.use(cors());
app.use(express.json());

app.post('/login', async (req, res) => {
  console.log('🔗 MONGO_URL =', process.env.MONGO_URL);
  const users = await userModel.find({});
  console.log("📋 כל המשתמשים במסד:", users);

  const { username, password } = req.body;
  console.log("🟡 בקשת התחברות:", req.body);

  try {
    const user = await userModel.findOne({ username });
    console.log("🔍 משתמש שנמצא:", user);

    if (user) {
      if (user.password === password) {
        res.json({ success: true, user });
      } else {
        res.json({ success: false, message: 'Wrong password' });
      }
    } else {
      res.json({ success: false, message: 'User not found' });
    }
  } catch (error) {
    console.error('Error during login:', error.message);
    res.status(500).json({ error: 'Error during login: ' + error.message });
  }
});

app.post('/signup', async (req, res) => {
  const { username, password, fullname } = req.body;

  if (!username || !password || !fullname) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const newUser = await userModel.create({ username, password, fullname });
    res.status(201).json(newUser);
  } catch (err) {
    console.error(err);
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Username already exists.' });
    }
    res.status(500).json({ error: 'Internal server error.' });
  }
});

app.post('/addmember', async (req, res) => {
  try {
    const member = await membersModel.create(req.body);
    res.status(201).json(member);
  } catch (err) {
    console.error('Error during adding member:', err.message);
    res.status(400).json({ error: 'Error during adding member: ' + err.message });
  }
});

app.use('/movies', moviesController);
app.use('/users', usersController);
app.use('/members', membersController);
app.use('/subscriptions', subscriptionController);

app.get('/members', async (req, res) => {
  try {
    const members = await getAllMembers();
    res.json(members);
  } catch (error) {
    console.error('Error fetching members:', error.message);
    res.status(500).json({ message: error.message });
  }
});

app.get('/subscriptions', async (req, res) => {
  try {
    const subscriptions = await getAllSubscriptions();
    res.json(subscriptions);
  } catch (error) {
    console.error('Error fetching subscriptions:', error.message);
    res.status(500).json({ message: error.message });
  }
});

app.post('/subscriptions', async (req, res) => {
  const { memberId, movieId, dateWatched } = req.body;
  try {
    const member = await Member.findById(memberId);
    const movie = await Movie.findById(movieId);

    if (!member || !movie) {
      return res.status(404).send('Member or Movie not found');
    }

    member.watchedMovies.push({ _id: movie._id, title: movie.title, dateWatched });
    await member.save();

    res.status(200).json(member);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/users', async (req, res) => {
  try {
    const users = await getAllUsers();
    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error.message);
    res.status(500).json({ message: error.message });
  }
});

// ✅ חדש: שליפת סרט לפי slug
app.get('/api/movies/slug/:slug', async (req, res) => {
  try {
    const movie = await Movie.findOne({ slug: req.params.slug });
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json(movie);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    res.status(400).json({ error: 'Malformed JSON request' });
  } else {
    next();
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
