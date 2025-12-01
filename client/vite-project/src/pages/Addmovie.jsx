import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import { addMovie } from '../redux/action';

const AddMovie = () => {
  const [movieData, setMovieData] = useState({
    Name: '',
    YearPremiered: '',
    Genres: [],
    ImageURL: ''
  });

  const dispatch = useDispatch();

  const handleChange = event => {
    const { name, value } = event.target;
    setMovieData({
      ...movieData,
      [name]: value
    });
  };

  const handleGenreChange = event => {
    const selectedGenres = Array.from(event.target.selectedOptions, option => option.value);
    setMovieData({
      ...movieData,
      Genres: selectedGenres
    });
  };

  const generateSlug = (name) => {
    return name.toLowerCase().replace(/\s+/g, '-');
  };

  const handleSubmit = event => {
    event.preventDefault();

    const movieToSubmit = {
      ...movieData,
      slug: generateSlug(movieData.Name)
    };

    dispatch(addMovie(movieToSubmit));

    setMovieData({
      Name: '',
      YearPremiered: '',
      Genres: [],
      ImageURL: ''
    });
  };

  return (
    <Container className="py-5">
      <h1 className="mb-4">Add Movie</h1>
      <Form onSubmit={handleSubmit}>
        <Form.Group as={Col} controlId="formGridName">
          <Form.Label>Movie Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter movie name"
            name="Name"
            value={movieData.Name || ''}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group as={Col} controlId="formGridYear">
          <Form.Label>Year Premiered</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter year premiered"
            name="YearPremiered"
            value={movieData.YearPremiered || ''}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group as={Col} controlId="formGridGenres">
          <Form.Label>Genres</Form.Label>
          <Form.Control
            as="select"
            multiple
            name="Genres"
            value={movieData.Genres || []}
            onChange={handleGenreChange}
            required
          >
            <option value="Drama">Drama</option>
            <option value="Science-Fiction">Science-Fiction</option>
            <option value="Thriller">Thriller</option>
          </Form.Control>
        </Form.Group>

        <Form.Group as={Col} controlId="formGridImage">
          <Form.Label>Image URL</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter image URL"
            name="ImageURL"
            value={movieData.ImageURL || ''}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Add Movie
        </Button>
      </Form>
    </Container>
  );
};

export default AddMovie;
