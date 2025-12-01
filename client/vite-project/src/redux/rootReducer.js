import {
  FETCH_MOVIES_REQUEST, FETCH_MOVIES_SUCCESS, FETCH_MOVIES_FAILURE,
  ADD_MOVIE_REQUEST, ADD_MOVIE_SUCCESS, ADD_MOVIE_FAILURE,
  UPDATE_MOVIE_REQUEST, UPDATE_MOVIE_SUCCESS, UPDATE_MOVIE_FAILURE,
  DELETE_MOVIE_REQUEST, DELETE_MOVIE_SUCCESS, DELETE_MOVIE_FAILURE,
  SET_CURRENT_USER, ADD_USER, REMOVE_USER,
  FETCH_MEMBERS_REQUEST, FETCH_MEMBERS_SUCCESS, FETCH_MEMBERS_FAILURE,
  ADD_MEMBER_REQUEST, ADD_MEMBER_SUCCESS, ADD_MEMBER_FAILURE,
  SUBSCRIBE_MEMBER_REQUEST, SUBSCRIBE_MEMBER_SUCCESS, SUBSCRIBE_MEMBER_FAILURE,
  UPDATE_MEMBER_REQUEST, UPDATE_MEMBER_SUCCESS, UPDATE_MEMBER_FAILURE,
  DELETE_MEMBER_REQUEST, DELETE_MEMBER_SUCCESS, DELETE_MEMBER_FAILURE,
} from '../redux/action'; // Import action types from a separate file

const initialState = {
  movies: {
    movies: [],
    loading: false,
    error: null,
  },
  members: {
    members: [],
    loading: false,
    error: null,
  },
  users: [],
  currentUser: null,
};

const rootReducer = (state = initialState, action) => {
  switch (action.type) {
    // Member-related actions
    case FETCH_MEMBERS_REQUEST:
    case ADD_MEMBER_REQUEST:
    case SUBSCRIBE_MEMBER_REQUEST:
    case UPDATE_MEMBER_REQUEST:
    case DELETE_MEMBER_REQUEST:
      return {
        ...state,
        members: {
          ...state.members,
          loading: true,
          error: null,
        },
      };

    case FETCH_MEMBERS_SUCCESS:
      return {
        ...state,
        members: {
          ...state.members,
          loading: false,
          members: action.payload,
        },
      };

    case ADD_MEMBER_SUCCESS:
    case SUBSCRIBE_MEMBER_SUCCESS:
      return {
        ...state,
        members: {
          ...state.members,
          loading: false,
          members: [...state.members.members, action.payload],
        },
      };

    case UPDATE_MEMBER_SUCCESS:
      return {
        ...state,
        members: {
          ...state.members,
          loading: false,
          members: state.members.members.map(member =>
            member._id === action.payload._id ? action.payload : member
          ),
        },
      };

    case DELETE_MEMBER_SUCCESS:
      return {
        ...state,
        members: {
          ...state.members,
          loading: false,
          members: state.members.members.filter(member => member._id !== action.payload),
        },
      };

    case FETCH_MEMBERS_FAILURE:
    case ADD_MEMBER_FAILURE:
    case SUBSCRIBE_MEMBER_FAILURE:
    case UPDATE_MEMBER_FAILURE:
    case DELETE_MEMBER_FAILURE:
      return {
        ...state,
        members: {
          ...state.members,
          loading: false,
          error: action.payload,
        },
      };

    // Movie-related actions
    case FETCH_MOVIES_REQUEST:
    case ADD_MOVIE_REQUEST:
    case UPDATE_MOVIE_REQUEST:
    case DELETE_MOVIE_REQUEST:
      return {
        ...state,
        movies: {
          ...state.movies,
          loading: true,
          error: null,
        },
      };

    case FETCH_MOVIES_SUCCESS:
      return {
        ...state,
        movies: {
          ...state.movies,
          loading: false,
          movies: action.payload,
        },
      };

    case ADD_MOVIE_SUCCESS:
      return {
        ...state,
        movies: {
          ...state.movies,
          loading: false,
          movies: [...state.movies.movies, action.payload],
        },
      };

    case UPDATE_MOVIE_SUCCESS:
      return {
        ...state,
        movies: {
          ...state.movies,
          loading: false,
          movies: state.movies.movies.map(movie =>
            movie._id === action.payload._id ? action.payload : movie
          ),
        },
      };

    case DELETE_MOVIE_SUCCESS:
      return {
        ...state,
        movies: {
          ...state.movies,
          loading: false,
          movies: state.movies.movies.filter(movie => movie._id !== action.payload),
        },
      };

    case FETCH_MOVIES_FAILURE:
    case ADD_MOVIE_FAILURE:
    case UPDATE_MOVIE_FAILURE:
    case DELETE_MOVIE_FAILURE:
      return {
        ...state,
        movies: {
          ...state.movies,
          loading: false,
          error: action.payload,
        },
      };

    // User-related actions
    case SET_CURRENT_USER:
      return {
        ...state,
        currentUser: action.payload,
      };

    case ADD_USER:
      return {
        ...state,
        users: [...state.users, action.payload],
      };

    case REMOVE_USER:
      return {
        ...state,
        users: state.users.filter(user => user.id !== action.payload),
      };

    default:
      return state;
  }
};

export default rootReducer;
