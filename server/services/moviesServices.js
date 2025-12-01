import moviesRepo from "../repositories/moviesRepo.js"
// פונקציה שמביאה את כל הסרטים מהמקומי והחיצוני ומשלבת אותם
const getAllMovies = async () => {
  try {
    const localMovies = await moviesRepo.getAllLocalMovies();
    const externalMovies = await moviesRepo.getAllExternalMovies();
    return [...localMovies, ...externalMovies];
  } catch (error) {
    throw new Error('Error fetching movies: ' + error.message);
  }
};

// פונקציה שמוסיפה סרט חדש
const createMovie = async (obj) => {
  try {
    return await moviesRepo.addMovie(obj);
  } catch (error) {
    throw new Error('Error adding movie: ' + error.message);
  }
};

// פונקציה שמעדכנת סרט קיים
const updateMovie = async (movieId, movieData) => {
  try {
    return await moviesRepo.updateMovieById(movieId, movieData);
  } catch (error) {
    throw new Error('Error updating movie: ' + error.message);
  }
};

// פונקציה שמוחקת סרט לפי מזהה
const deleteMovie = async (movieId) => {
  try {
    return await moviesRepo.deleteMovieById(movieId);
  } catch (error) {
    throw new Error('Error deleting movie: ' + error.message);
  }
};

export default {

  getAllMovies,
  createMovie,
  updateMovie,
  deleteMovie
};
