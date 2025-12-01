import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Image from 'react-bootstrap/Image';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import FormControl from 'react-bootstrap/FormControl';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovies, fetchMembers, deleteMovie, updateMovie } from '../redux/action';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [editMovieId, setEditMovieId] = useState(null);
  const [movieDetails, setMovieDetails] = useState({});
  const [username, setUsername] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { movies, loading: loadingMovies, error: errorMovies } = useSelector(state => state.movies);
  const { members, loading: loadingMembers, error: errorMembers } = useSelector(state => state.members);

  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    if (storedUsername) {
      setUsername(storedUsername);
    }

    dispatch(fetchMovies());
    const savedMembers = JSON.parse(localStorage.getItem('members'));
    if (savedMembers) {
      dispatch({ type: 'FETCH_MEMBERS_SUCCESS', payload: savedMembers });
    } else {
      dispatch(fetchMembers());
    }
  }, [dispatch]);

  useEffect(() => {
    if (movies.length > 0) {
      setFilteredMovies(movies);
    }
  }, [movies]);

  useEffect(() => {
    const results = searchTerm === '' ? movies : movies.filter(movie =>
      movie.Name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredMovies(results);
  }, [searchTerm, movies]);

  const handleSearchChange = event => {
    setSearchTerm(event.target.value);
  };

  const deleteMovieHandler = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this movie?");
    if (confirmDelete) {
      try {
        await dispatch(deleteMovie(id));
        alert("Movie deleted successfully!");
      } catch (error) {
        alert("Failed to delete movie.");
        console.error("Delete error:", error);
      }
    }
  };

  const editMovieHandler = (id) => {
    const movie = filteredMovies.find(movie => movie._id === id);
    setMovieDetails(movie);
    setEditMovieId(id);
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    try {
      await dispatch(updateMovie(editMovieId, movieDetails));
      alert("Movie updated successfully!");
      setEditMovieId(null);
      setMovieDetails({});
    } catch (error) {
      alert("Failed to update movie.");
      console.error("Update error:", error.response ? error.response.data : error.message);
    }
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setMovieDetails(prevDetails => ({ ...prevDetails, [name]: value }));
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <Container fluid className="py-5 bg-light">
      <h2 className="text-center mb-4 fw-bold text-primary">🎬 Welcome, {username}</h2>
      {loadingMovies || loadingMembers ? (
        <div className="text-center">Loading...</div>
      ) : errorMovies || errorMembers ? (
        <div className="text-danger text-center">Error: {errorMovies || errorMembers}</div>
      ) : (
        <>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <Form className="d-flex w-50">
              <FormControl
                type="text"
                placeholder="Search Movie..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="shadow-sm"
              />
            </Form>
            <div className="d-flex gap-2">
              <Link to="/home">
                <Button variant="primary">All Movies</Button>
              </Link>
              <Link to="/addmovie">
                <Button variant="success">Add Movie</Button>
              </Link>
              <Link to="/subscription">
                <Button variant="info">Subscriptions</Button>
              </Link>
            </div>
          </div>

          {editMovieId && (
            <Form onSubmit={handleUpdate} className="mb-4 p-4 border rounded bg-white shadow-sm">
              <h4 className="mb-3">Edit Movie</h4>
              <Form.Group controlId="formMovieName" className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  name="Name"
                  value={movieDetails.Name || ''}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group controlId="formMovieYear" className="mb-3">
                <Form.Label>Year Premiered</Form.Label>
                <Form.Control
                  type="text"
                  name="YearPremiered"
                  value={movieDetails.YearPremiered || ''}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group controlId="formMovieGenres" className="mb-3">
                <Form.Label>Genres</Form.Label>
                <Form.Control
                  type="text"
                  name="Genres"
                  value={(movieDetails.Genres || []).join(', ')}
                  onChange={event => handleInputChange({
                    target: {
                      name: 'Genres',
                      value: event.target.value.split(',').map(genre => genre.trim())
                    }
                  })}
                  required
                />
              </Form.Group>
              <Form.Group controlId="formMovieLink" className="mb-3">
                <Form.Label>Watch Link</Form.Label>
                <Form.Control
                  type="text"
                  name="watchLink"
                  value={movieDetails.watchLink || ''}
                  onChange={handleInputChange}
                  placeholder="https://example.com"
                />
              </Form.Group>
              <Button variant="primary" type="submit">Update</Button>
              <Button
                variant="secondary"
                className="ms-2"
                type="button"
                onClick={() => {
                  setEditMovieId(null);
                  setMovieDetails({});
                }}
              >
                Cancel
              </Button>
            </Form>
          )}

          <div className="d-flex flex-column align-items-center">
            <Card className="shadow-lg mb-4 w-100 border-0">
              <Card.Header className="bg-primary text-white">
                <h3 className="text-center m-0">🎞️ Movies Library</h3>
              </Card.Header>
              <Card.Body className="bg-white">
                {filteredMovies.map((mov) => (
                  <div key={mov._id} className="mb-4 movie-item p-3 border rounded shadow-sm bg-light">
                    <Row>
                      <Col xs={12} md={4} className="text-center mb-3 mb-md-0">
                        <Image
                          src={mov.ImageURL}
                          alt={mov.Name}
                          className="movie-image rounded shadow"
                          thumbnail
                          fluid
                          style={{ cursor: 'pointer' }}
                          onClick={() => navigate(`/series/${mov.slug}`)}
                        />
                      </Col>
                      <Col xs={12} md={8} className="d-flex align-items-center">
                        <div className="movie-details w-100">
                          <h4 className="text-primary fw-bold">{mov.Name}</h4>
                          <p className="mb-1"><strong>Year Premiered:</strong> {mov.YearPremiered}</p>
                          <p className="mb-2"><strong>Genres:</strong> {mov.Genres ? mov.Genres.join(', ') : 'No genres available'}</p>
                          <div className="mb-3 d-flex flex-wrap gap-2">
                            <Button variant="warning" onClick={() => editMovieHandler(mov._id)}>
                              Edit
                            </Button>
                            <Button variant="danger" onClick={() => deleteMovieHandler(mov._id)}>
                              Delete
                            </Button>
                            {mov.watchLink && (
                              <Button
                                variant="success"
                                href={mov.watchLink}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                ▶ צפייה
                              </Button>
                            )}
                          </div>
                          <p className="mb-1 fw-bold text-secondary">🎟 Watched by:</p>
                          <div className="d-flex flex-wrap gap-2">
                            {members
                              .filter(member =>
                                member.watchedMovies && member.watchedMovies.some(watched => watched._id === mov._id))
                              .map(subscriber => (
                                <Link
                                  key={subscriber._id}
                                  to={`/member/${subscriber._id}`}
                                  className="badge bg-secondary text-decoration-none px-3 py-2 rounded-pill"
                                >
                                  {subscriber.fullname}
                                </Link>
                              ))}
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </div>
                ))}
              </Card.Body>
            </Card>
          </div>

          <div className="text-center">
            <Button variant="dark" className="w-25 mt-4" onClick={scrollToTop}>
              ⬆ Back to Top
            </Button>
          </div>
        </>
      )}
    </Container>
  );
};

export default Home;