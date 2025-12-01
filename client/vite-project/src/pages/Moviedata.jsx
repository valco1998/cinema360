import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { fetchMovies } from '../redux/action';

const Moviedata = () => {
  const { movieId } = useParams();
  const dispatch = useDispatch();
  const movies = useSelector((state) => state.movies.movies);
  const movie = movies.find((m) => m._id === movieId);

  useEffect(() => {
    if (!movie) {
      dispatch(fetchMovies());
    }
  }, [dispatch, movie, movieId]);

  useEffect(() => {
    if (!movie && movies.length > 0) {
      window.location.reload();
    }
  }, [movie, movies]);

  if (!movie) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>{movie.Name}</h1>
      <p><strong>Year Premiered:</strong> {movie.YearPremiered}</p>
      <p><strong>Genres:</strong> {movie.Genres.join(', ')}</p>
      <img src={movie.ImageURL} alt={movie.Name} />
    </div>
  );
};

export default Moviedata;
