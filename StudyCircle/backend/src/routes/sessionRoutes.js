const express = require('express');
const { listSessions, createSession } = require('../controllers/sessionController');
const { protect } = require('../middleware/authMiddleware');
const { sessionRules } = require('../middleware/validate');
const { asyncHandler } = require('../middleware/errorMiddleware');

const router = express.Router();

router.get('/', asyncHandler(listSessions));
router.post('/', protect, sessionRules, asyncHandler(createSession));

module.exports = router;
