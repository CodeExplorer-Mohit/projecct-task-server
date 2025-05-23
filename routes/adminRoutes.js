const express = require('express');
const { authenticate, isAdmin } = require('../middleware/authMiddleware');
const {
  getAllUsers,
  addUser,
  deleteUser,
} = require('../controllers/adminController');

const router = express.Router();

router.get('/users', authenticate, isAdmin, getAllUsers);
router.post('/users', authenticate, isAdmin, addUser);
router.delete('/users/:id', authenticate, isAdmin, deleteUser);

module.exports = router;
