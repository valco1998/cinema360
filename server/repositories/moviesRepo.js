import Movie from '../models/moviesModel.js';
import axios from "axios"
import mongoose from 'mongoose';
// URL של ה-API החיצוני
const MOVIES_URL = 'http://api.tvmaze.com/shows';

// הוספת סרט חדש
const addMovie = async (obj) => {
  try {
    const mov = new Movie(obj);
    return await mov.save();
  } catch (error) {
    throw new Error('Error adding movie: ' + error.message);
  }
};

// קבלת כל הסרטים מהמסד נתונים המקומי
const getAllLocalMovies = async () => {
  try {
    return await Movie.find();
  } catch (error) {
    throw new Error('Error fetching local movies: ' + error.message);
  }
};

// קבלת כל הסרטים מה-API החיצוני
const getAllExternalMovies = async () => {
  try {
    const response = await axios.get(MOVIES_URL);
    return response.data.map(movie => ({
      _id: movie.id.toString(), // המרת ID חיצוני ל-_id
      Name: movie.name,
      YearPremiered: movie.premiered,
      Genres: movie.genres || [],
      ImageURL: movie.image ? movie.image.medium : '', // Assuming there's an image object with a medium field
      Type: movie.type,
      URL: movie.url
    }));
  } catch (error) {
    throw new Error('Error fetching external movies: ' + error.message);
  }
};

// מחיקת סרט לפי ID
const deleteMovieById = async (id) => {
  try {
    // חפש סרט עם ID המומר למחרוזת
    const result = await Movie.findOneAndDelete({ _id: id.toString() });
    if (!result) {
      throw new Error('Movie not found');
    }
    return result;
  } catch (error) {
    throw new Error('Error deleting movie: ' + error.message);
  }
};

// עדכון פרטי סרט לפי ID
const updateMovieById = async (id, updateData) => {
  try {
    // עדכן סרט עם ID המומר למחרוזת
    const result = await Movie.findOneAndUpdate({ _id: id.toString() }, updateData, { new: true, runValidators: true });
    if (!result) {
      throw new Error('Movie not found');
    }
    return result;
  } catch (error) {
    throw new Error('Error updating movie: ' + error.message);
  }
};

export default {
  addMovie,
  getAllLocalMovies,
  getAllExternalMovies,
  deleteMovieById,
  updateMovieById
};
