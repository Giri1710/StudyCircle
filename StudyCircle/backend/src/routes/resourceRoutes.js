const express = require('express');
const { listResources, createResource } = require('../controllers/resourceController');
const { protect } = require('../middleware/authMiddleware');
const { resourceRules } = require('../middleware/validate');
const { asyncHandler } = require('../middleware/errorMiddleware');

const router = express.Router();

router.get('/', asyncHandler(listResources));
router.post('/', protect, resourceRules, asyncHandler(createResource));

module.exports = router;
