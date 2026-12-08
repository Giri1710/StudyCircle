const express = require('express');
const { listDiscussions, createDiscussion, addAnswer } = require('../controllers/discussionController');
const { protect } = require('../middleware/authMiddleware');
const { discussionRules, answerRules } = require('../middleware/validate');
const { asyncHandler } = require('../middleware/errorMiddleware');

const router = express.Router();

router.get('/', asyncHandler(listDiscussions));
router.post('/', protect, discussionRules, asyncHandler(createDiscussion));
router.post('/:id/answers', protect, answerRules, asyncHandler(addAnswer));

module.exports = router;
