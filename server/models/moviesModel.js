import mongoose from "mongoose";

const moviesSchema = new mongoose.Schema({
  Name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true }, // כתובת ידידותית ל-URL
  YearPremiered: { type: String, required: true },
  ImageURL: { type: String, required: true },
  Genres: { type: [String], required: true },
  EpisodesCount: { type: Number, default: 0 }, // אם אתה רוצה ליצור כפתורי פרקים
}, 
{ versionKey: false });

const Movie = mongoose.model('Movie', moviesSchema);

export default Movie;
