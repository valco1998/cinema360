// server/addSlugsToMovies.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Movie from '../server/models/moviesModel.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ Connection error:", error.message);
    process.exit(1);
  }
};

const generateSlug = (name) => {
  return name.toLowerCase().replace(/\s+/g, '-');
};

const addSlugsToMovies = async () => {
  await connectDB();

  const movies = await Movie.find();

  for (const movie of movies) {
    if (!movie.slug) {
      movie.slug = generateSlug(movie.Name);
      await movie.save();
      console.log(`✅ Added slug to: ${movie.Name}`);
    }
  }

  console.log("🎉 Finished updating slugs.");
  process.exit();
};

addSlugsToMovies();
