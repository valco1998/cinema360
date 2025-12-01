import usersRepo from '../repositories/usersRepo.js';
import User from '../models/userModel.js';
// פונקציה להוספת משתמש
const addUser = async (obj) => {
  try {
    const newUser = new User(obj); // נניח שהמודל 'User' תומך ביצירת אובייקט חדש
    await newUser.save(); // שמירה במסד הנתונים
    return newUser; // החזרת המשתמש שנשמר
  } catch (error) {
    throw new Error('Error adding user: ' + error.message);
  }
};

// פונקציה להחזרת כל המשתמשים
const getAllUsers = async () => {
  try {
    return await User.find(); // החזרת כל המשתמשים
  } catch (error) {
    throw new Error('Error fetching users: ' + error.message);
  }
};
export default {
  addUser,
  getAllUsers
};
