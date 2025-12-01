const router = express.Router();
import moviesService from "../services/moviesServices.js"
import express from "express"
// Route to add a new movie
router.post('/', async (req, res) => {
  console.log('Request body:', req.body);
  try {
    const movieObj = req.body;
    if (!movieObj.Name || !movieObj.YearPremiered || !movieObj.Genres) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const newMovie = await moviesService.createMovie(movieObj);
    res.status(201).json(newMovie);
  } catch (error) {
    console.error('Error adding movie:', error);
    res.status(500).json({ error: 'Error adding movie: ' + error.message });
  }
});

// Route to get all movies (local and external)
router.get('/', async (req, res) => {
  try {
    const movies = await moviesService.getAllMovies();
    console.log('Movies fetched:', movies); // הדפסת התוצאות
    res.status(200).json(movies);
  } catch (error) {
    console.error('Error fetching movies:', error);
    res.status(500).json({ error: 'Error fetching movies: ' + error.message });
  }
});

// Route to update a movie by ID
router.put('/:id', async (req, res) => {
  console.log('Request body:', req.body);
  const { id } = req.params;
  const updates = req.body;

  if (!id || Object.keys(updates).length === 0) {
    return res.status(400).json({ error: 'ID and updates are required' });
  }

  try {
    const updatedMovie = await moviesService.updateMovie(id, updates);
    if (!updatedMovie) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    res.status(200).json(updatedMovie);
  } catch (error) {
    console.error('Error updating movie:', error);
    res.status(500).json({ error: 'Error updating movie: ' + error.message });
  }
});

// Route to delete a movie by ID
router.delete('/:id', async (req, res) => {
  console.log('Delete request body:', req.body);  // הדפסת נתוני הבקשה
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ error: 'ID is required' });
  }
  try {
    const result = await moviesService.deleteMovie(id);
    if (!result) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    res.status(200).json({ message: 'Movie deleted successfully!' });
  } catch (error) {
    console.error('Error deleting movie:', error);
    res.status(500).json({ error: 'Error deleting movie: ' + error.message });
  }
});

export default  router;
