const express = require('express');
const {
  getEvents,
  getEventById,
  importEvent
} = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getEvents);
router.get('/:id', getEventById);
router.post('/import/:id', protect, importEvent);

module.exports = router;
