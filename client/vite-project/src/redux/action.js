import axios from 'axios';

// Action Types
export const FETCH_MOVIES_REQUEST = 'FETCH_MOVIES_REQUEST';
export const FETCH_MOVIES_SUCCESS = 'FETCH_MOVIES_SUCCESS';
export const FETCH_MOVIES_FAILURE = 'FETCH_MOVIES_FAILURE';

export const ADD_MOVIE_REQUEST = 'ADD_MOVIE_REQUEST';
export const ADD_MOVIE_SUCCESS = 'ADD_MOVIE_SUCCESS';
export const ADD_MOVIE_FAILURE = 'ADD_MOVIE_FAILURE';

export const UPDATE_MOVIE_REQUEST = 'UPDATE_MOVIE_REQUEST';
export const UPDATE_MOVIE_SUCCESS = 'UPDATE_MOVIE_SUCCESS';
export const UPDATE_MOVIE_FAILURE = 'UPDATE_MOVIE_FAILURE';

export const DELETE_MOVIE_REQUEST = 'DELETE_MOVIE_REQUEST';
export const DELETE_MOVIE_SUCCESS = 'DELETE_MOVIE_SUCCESS';
export const DELETE_MOVIE_FAILURE = 'DELETE_MOVIE_FAILURE';

export const SET_CURRENT_USER = 'SET_CURRENT_USER';
export const ADD_USER = 'ADD_USER';
export const REMOVE_USER = 'REMOVE_USER';

export const FETCH_MEMBERS_REQUEST = 'FETCH_MEMBERS_REQUEST';
export const FETCH_MEMBERS_SUCCESS = 'FETCH_MEMBERS_SUCCESS';
export const FETCH_MEMBERS_FAILURE = 'FETCH_MEMBERS_FAILURE';

export const ADD_MEMBER_REQUEST = 'ADD_MEMBER_REQUEST';
export const ADD_MEMBER_SUCCESS = 'ADD_MEMBER_SUCCESS';
export const ADD_MEMBER_FAILURE = 'ADD_MEMBER_FAILURE';

export const SUBSCRIBE_MEMBER_REQUEST = 'SUBSCRIBE_MEMBER_REQUEST';
export const SUBSCRIBE_MEMBER_SUCCESS = 'SUBSCRIBE_MEMBER_SUCCESS';
export const SUBSCRIBE_MEMBER_FAILURE = 'SUBSCRIBE_MEMBER_FAILURE';

export const UPDATE_MEMBER_REQUEST = 'UPDATE_MEMBER_REQUEST';
export const UPDATE_MEMBER_SUCCESS = 'UPDATE_MEMBER_SUCCESS';
export const UPDATE_MEMBER_FAILURE = 'UPDATE_MEMBER_FAILURE';

export const DELETE_MEMBER_REQUEST = 'DELETE_MEMBER_REQUEST';
export const DELETE_MEMBER_SUCCESS = 'DELETE_MEMBER_SUCCESS';
export const DELETE_MEMBER_FAILURE = 'DELETE_MEMBER_FAILURE';

// Member Actions
export const fetchMembersRequest = () => ({
  type: FETCH_MEMBERS_REQUEST,
});

export const fetchMembersSuccess = (members) => ({
  type: FETCH_MEMBERS_SUCCESS,
  payload: members,
});

export const fetchMembersFailure = (error) => ({
  type: FETCH_MEMBERS_FAILURE,
  payload: error,
});

export const fetchMembers = () => async (dispatch) => {
  dispatch(fetchMembersRequest());
  try {
    const response = await axios.get('http://localhost:1500/members');
    dispatch(fetchMembersSuccess(response.data));
  } catch (error) {
    dispatch(fetchMembersFailure(error.message));
  }
};

export const addMemberRequest = () => ({
  type: ADD_MEMBER_REQUEST,
});

export const addMemberSuccess = (member) => ({
  type: ADD_MEMBER_SUCCESS,
  payload: member,
});

export const addMemberFailure = (error) => ({
  type: ADD_MEMBER_FAILURE,
  payload: error,
});

export const addMember = (member) => async (dispatch) => {
  dispatch(addMemberRequest());
  try {
    const response = await axios.post('http://localhost:1500/members', member);
    dispatch(addMemberSuccess(response.data));
    return response.data; // Add this line to return the new member
  } catch (error) {
    dispatch(addMemberFailure(error.message));
  }
};

export const subscribeMemberRequest = () => ({
  type: SUBSCRIBE_MEMBER_REQUEST,
});

export const subscribeMemberSuccess = (subscription) => ({
  type: SUBSCRIBE_MEMBER_SUCCESS,
  payload: subscription,
});

export const subscribeMemberFailure = (error) => ({
  type: SUBSCRIBE_MEMBER_FAILURE,
  payload: error,
});

export const subscribeMember = (memberId, movieId, dateWatched) => async (dispatch) => {
  dispatch(subscribeMemberRequest());
  try {
    const response = await axios.post(`http://localhost:1500/subscriptions`, { memberId, movieId, dateWatched });
    dispatch(subscribeMemberSuccess(response.data));
  } catch (error) {
    dispatch(subscribeMemberFailure(error.message));
  }
};

export const updateMemberRequest = () => ({
  type: UPDATE_MEMBER_REQUEST,
});

export const updateMemberSuccess = (member) => ({
  type: UPDATE_MEMBER_SUCCESS,
  payload: member,
});

export const updateMemberFailure = (error) => ({
  type: UPDATE_MEMBER_FAILURE,
  payload: error,
});

export const updateMember = (memberId, updates) => async (dispatch) => {
  dispatch(updateMemberRequest());
  try {
    const response = await axios.put(`http://localhost:1500/members/${memberId}`, updates);
    dispatch(updateMemberSuccess(response.data));
  } catch (error) {
    dispatch(updateMemberFailure(error.message));
  }
};

export const deleteMemberRequest = () => ({
  type: DELETE_MEMBER_REQUEST,
});

export const deleteMemberSuccess = (memberId) => ({
  type: DELETE_MEMBER_SUCCESS,
  payload: memberId,
});

export const deleteMemberFailure = (error) => ({
  type: DELETE_MEMBER_FAILURE,
  payload: error,
});

export const deleteMember = (memberId) => async (dispatch) => {
  dispatch(deleteMemberRequest());
  try {
    await axios.delete(`http://localhost:1500/members/${memberId}`);
    dispatch(deleteMemberSuccess(memberId));
  } catch (error) {
    dispatch(deleteMemberFailure(error.message));
  }
};

// Movie Actions
export const fetchMoviesRequest = () => ({
  type: FETCH_MOVIES_REQUEST,
});

export const fetchMoviesSuccess = (movies) => ({
  type: FETCH_MOVIES_SUCCESS,
  payload: movies,
});

export const fetchMoviesFailure = (error) => ({
  type: FETCH_MOVIES_FAILURE,
  payload: error,
});

export const fetchMovies = () => async (dispatch) => {
  dispatch(fetchMoviesRequest());
  try {
    const response = await axios.get('http://localhost:1500/movies');
    dispatch(fetchMoviesSuccess(response.data));
  } catch (error) {
    dispatch(fetchMoviesFailure(error.message));
  }
};

export const addMovieRequest = () => ({
  type: ADD_MOVIE_REQUEST,
});

export const addMovieSuccess = (movie) => ({
  type: ADD_MOVIE_SUCCESS,
  payload: movie,
});

export const addMovieFailure = (error) => ({
  type: ADD_MOVIE_FAILURE,
  payload: error,
});

export const addMovie = (movie) => async (dispatch) => {
  dispatch(addMovieRequest());
  try {
    const response = await axios.post('http://localhost:1500/movies', movie);
    dispatch(addMovieSuccess(response.data));
  } catch (error) {
    dispatch(addMovieFailure(error.message));
  }
};

export const updateMovieRequest = () => ({
  type: UPDATE_MOVIE_REQUEST,
});

export const updateMovieSuccess = (movie) => ({
  type: UPDATE_MOVIE_SUCCESS,
  payload: movie,
});

export const updateMovieFailure = (error) => ({
  type: UPDATE_MOVIE_FAILURE,
  payload: error,
});

export const updateMovie = (id, updates) => async (dispatch) => {
  dispatch(updateMovieRequest());
  try {
    const response = await axios.put(`http://localhost:1500/movies/${id}`, updates);
    dispatch(updateMovieSuccess(response.data));
  } catch (error) {
    dispatch(updateMovieFailure(error.message));
  }
};

export const deleteMovieRequest = () => ({
  type: DELETE_MOVIE_REQUEST,
});

export const deleteMovieSuccess = (movieId) => ({
  type: DELETE_MOVIE_SUCCESS,
  payload: movieId,
});

export const deleteMovieFailure = (error) => ({
  type: DELETE_MOVIE_FAILURE,
  payload: error,
});

export const deleteMovie = (id) => async (dispatch) => {
  dispatch(deleteMovieRequest());
  try {
    await axios.delete(`http://localhost:1500/movies/${id}`);
    dispatch(deleteMovieSuccess(id));
  } catch (error) {
    dispatch(deleteMovieFailure(error.message));
  }
};

// User Actions
export const setCurrentUser = (user) => ({
  type: SET_CURRENT_USER,
  payload: user,
});

export const addUser = (user) => ({
  type: ADD_USER,
  payload: user,
});

export const removeUser = (userId) => ({
  type: REMOVE_USER,
  payload: userId,
});
