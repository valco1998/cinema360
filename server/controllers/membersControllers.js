import express from 'express';
import membersService from '../services/membersServices.js'; // שים לב ל־.js בסוף

const router = express.Router();

router.post('/', async (req, res) => {
    console.log('request.body :', req.body);
    try {
      const { email, city, fullname } = req.body;
  
      // ודא שהשדות הנדרשים קיימים
      if (!email || !city || !fullname) {
        return res.status(400).json({ message: 'Please provide email, city, and fullname' });
      }
  
      // יצירת חבר חדש
      const newMember = await membersService.createMember(req.body);
      res.status(201).json(newMember); // החזרת חבר שנוסף בהצלחה
    } catch (error) {
      // טיפול בשגיאה אם מייל כפול
      if (error.code === 11000) {
        return res.status(400).json({ message: 'Email already exists' });
      }
  
      // שגיאה אחרת
      console.error('Error adding member:', error.message);
      res.status(500).json({ message: 'Error adding member: ' + error.message });
    }
  });
  
router.get('/', async (req, res) => {
  try {
    const members = await membersService.getAllMembers();
    console.log('All members:', members);
    res.status(200).json(members);
  } catch (error) {
    console.error('Error fetching members:', error.message);
    res.status(500).json({ message: 'Error fetching members: ' + error.message });
  }
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  if (!id || Object.keys(updates).length === 0) {
    return res.status(400).json({ error: 'ID and updates are required' });
  }

  try {
    const updatedMember = await membersService.updateMemberById(id, updates);
    if (!updatedMember) {
      return res.status(404).json({ error: 'Member not found' });
    }
    res.status(200).json(updatedMember);
  } catch (error) {
    console.error('Error updating member:', error);
    res.status(500).json({ error: 'Error updating member: ' + error.message });
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ error: 'ID is required' });
  }

  try {
    const deletedMember = await membersService.deleteMemberById(id);
    if (!deletedMember) {
      return res.status(404).json({ error: 'Member not found' });
    }
    res.status(200).json({ message: 'Member deleted successfully' });
  } catch (error) {
    console.error('Error deleting member:', error);
    res.status(500).json({ error: 'Error deleting member: ' + error.message });
  }
});

export default router;
