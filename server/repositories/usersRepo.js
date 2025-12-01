
import User from '../models/userModel.js'; 

// Create
const addUser = (obj) => {
  const user = new User(obj);
  return user.save();
};

export default 
{addUser };
