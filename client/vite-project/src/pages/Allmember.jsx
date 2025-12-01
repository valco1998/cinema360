import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMembers, fetchMovies, subscribeMember, deleteMember, updateMember } from '../redux/action';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const AllMembers = () => {
  const dispatch = useDispatch();
  const members = useSelector((state) => state.members.members) || [];
  const loading = useSelector((state) => state.members.loading);
  const error = useSelector((state) => state.members.error);
  const movies = useSelector((state) => state.movies.movies) || [];
  const [selectedMember, setSelectedMember] = useState(null);
  const [newSubscription, setNewSubscription] = useState(false);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    const savedMembers = JSON.parse(localStorage.getItem('members'));
    if (savedMembers) {
      dispatch({ type: 'FETCH_MEMBERS_SUCCESS', payload: savedMembers });
      console.log(savedMembers);
      
    } else {
      dispatch(fetchMembers());
    }
    dispatch(fetchMovies());
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem('members', JSON.stringify(members));
  }, [members]);

  const handleSubscriptionSubmit = (movieId, dateWatched) => {
    dispatch(subscribeMember(selectedMember._id, movieId, dateWatched)).then(() => {
      const updatedMembers = members.map((member) =>
        member._id === selectedMember._id
          ? {
              ...member,
              watchedMovies: [
                ...(member.watchedMovies || []),
                { _id: movieId, title: movies.find((movie) => movie._id === movieId)?.Name, dateWatched },
              ],
            }
          : member
      );

      localStorage.setItem('members', JSON.stringify(updatedMembers));
      dispatch({ type: 'FETCH_MEMBERS_SUCCESS', payload: updatedMembers });
      setSelectedMember(null);
      setNewSubscription(false);
    });
  };

  const handleSubscribeClick = (member) => {
    setSelectedMember(member);
    setNewSubscription(true);
  };

  const handleDeleteMember = (memberId) => {
    dispatch(deleteMember(memberId));
  };

  const handleEditMember = (member) => {
    setSelectedMember(member);
    setEditMode(true);
  };

  const handleUpdateMember = (memberId, updates) => {
    const memberToUpdate = members.find(member => member._id === memberId);
    const updatedMember = {
      ...memberToUpdate,
      ...updates,
      watchedMovies: memberToUpdate.watchedMovies // Retain the existing watchedMovies
    };

    dispatch(updateMember(memberId, updatedMember)).then(() => {
      const updatedMembers = members.map((member) =>
        member._id === memberId ? updatedMember : member
      );
      localStorage.setItem('members', JSON.stringify(updatedMembers));
      dispatch({ type: 'FETCH_MEMBERS_SUCCESS', payload: updatedMembers });
      setSelectedMember(null);
      setEditMode(false);
    });
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="container mt-5">
      <h2>All Members</h2>
      <ul className="list-group">
        {members.map((member) => (
          <li key={member._id} className="list-group-item">
            <h5>{member.fullname}</h5>
            <p>Email: {member.email}</p>
            <p>City: {member.city}</p>
            <div>
              <h6>Watched Movies</h6>
              <ul>
                {(member.watchedMovies || []).map((movie, index) => (
                  <li key={`${movie._id}-${index}`}>
                    <Link to={`/movies/${movie._id}`}>{movie.title}</Link> - {movie.dateWatched}
                  </li>
                ))}
              </ul>
              <button className="btn btn-primary me-2" onClick={() => handleSubscribeClick(member)}>
                Subscribe to new movie
              </button>
              <button className="btn btn-secondary me-2" onClick={() => handleEditMember(member)}>
                Edit
              </button>
              <button className="btn btn-danger" onClick={() => handleDeleteMember(member._id)}>
                Delete
              </button>
              {newSubscription && selectedMember && selectedMember._id === member._id && (
                <SubscriptionForm
                  member={selectedMember}
                  movies={movies}
                  onClose={() => setNewSubscription(false)}
                  onSubmit={handleSubscriptionSubmit}
                />
              )}
              {editMode && selectedMember && selectedMember._id === member._id && (
                <EditMemberForm
                  member={selectedMember}
                  onClose={() => setEditMode(false)}
                  onSubmit={handleUpdateMember}
                />
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

const SubscriptionForm = ({ member, movies, onClose, onSubmit }) => {
  const [selectedMovie, setSelectedMovie] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(selectedMovie, date);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3">
      <div className="mb-3">
        <label htmlFor="movie" className="form-label">Movie</label>
        <select
          className="form-select"
          id="movie"
          value={selectedMovie}
          onChange={(e) => setSelectedMovie(e.target.value)}
          required
        >
          <option value="">Select a movie</option>
          {movies.map((movie) => (
            <option key={movie._id} value={movie._id}>{movie.Name}</option>
          ))}
        </select>
      </div>
      <div className="mb-3">
        <label htmlFor="date" className="form-label">Date</label>
        <input
          type="date"
          className="form-control"
          id="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary me-2">Subscribe</button>
      <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
    </form>
  );
};

const EditMemberForm = ({ member, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    fullname: member.fullname,
    email: member.email,
    city: member.city,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(member._id, formData);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3">
      <div className="mb-3">
        <label htmlFor="fullname" className="form-label">Full Name</label>
        <input
          type="text"
          className="form-control"
          id="fullname"
          name="fullname"
          value={formData.fullname}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="email" className="form-label">Email</label>
        <input
          type="email"
          className="form-control"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="city" className="form-label">City</label>
        <input
          type="text"
          className="form-control"
          id="city"
          name="city"
          value={formData.city}
          onChange={handleChange}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary me-2">Update Member</button>
      <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
    </form>
  );
};

export default AllMembers;
