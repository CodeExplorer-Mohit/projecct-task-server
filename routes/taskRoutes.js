const express = require('express');
const router = express.Router();
const {
  createTask,
  getAllTasks,
  getUserTasks,
  updateTask,
  deleteTask,
  getTaskById,
  updateTaskStatusByUser,
} = require('../controllers/taskController');
const { authenticate, isAdmin } = require('../middleware/authMiddleware');

router.post('/', authenticate, isAdmin, createTask);
router.get('/', authenticate, isAdmin, getAllTasks);
router.get('/my-tasks', authenticate, getUserTasks);
router.put('/:id', authenticate, isAdmin, updateTask);
router.delete('/:id', authenticate, isAdmin, deleteTask);

router.get('/:id', authenticate, authenticate, getTaskById);
router.patch('/status/:id', authenticate, updateTaskStatusByUser);

module.exports = router;
