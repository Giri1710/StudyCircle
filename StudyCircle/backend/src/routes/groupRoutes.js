const express = require('express');
const { listGroups, createGroup, joinGroup, leaveGroup } = require('../controllers/groupController');
const { protect } = require('../middleware/authMiddleware');
const { groupRules } = require('../middleware/validate');
const { asyncHandler } = require('../middleware/errorMiddleware');

const router = express.Router();

router.get('/', asyncHandler(listGroups));
router.post('/', protect, groupRules, asyncHandler(createGroup));
router.post('/:id/join', protect, asyncHandler(joinGroup));
router.post('/:id/leave', protect, asyncHandler(leaveGroup));

module.exports = router;
