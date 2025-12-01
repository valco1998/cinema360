import express from "express"
import usersServices from "../services/usersServices.js";
const router = express.Router();

// Create a new user
router.post('/', async (req, res) => {
  try {
    const obj = req.body;
    const result = await userServices.addUser(obj);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
});

// Get all users
router.get('/', async (req, res) => {
  try {
    const users = await usersServices.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Error fetching users: ' + error.message });
  }
});

export default  router;


