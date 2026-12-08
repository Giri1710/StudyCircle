const { body, validationResult } = require('express-validator');

// Runs after a rule chain; returns the frontend-friendly { message } shape.
function validate(req, res, next) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    const errors = result.array();
    return res.status(400).json({ message: errors[0].msg, errors });
  }
  return next();
}

// Frontend sends meetingLink as '' when blank, and may omit the protocol.
function normalizeLink(value) {
  const v = String(value || '').trim();
  if (!v) return '';
  return /^[a-z][a-z0-9+.-]*:/i.test(v) ? v : `https://${v}`;
}

const registerRules = [
  body('name').trim().isLength({ min: 2, max: 60 }).withMessage('Name must be 2–60 characters'),
  body('email').isEmail().withMessage('Enter a valid email'),
  body('password').isLength({ min: 8, max: 72 }).withMessage('Password must contain at least 8 characters'),
  validate,
];

const loginRules = [
  body('email').isEmail().withMessage('Enter a valid email'),
  body('password').notEmpty().withMessage('Password is required'),
  validate,
];

const groupRules = [
  body('name').trim().isLength({ min: 3, max: 80 }).withMessage('Group name must be 3–80 characters'),
  body('subject').trim().isLength({ min: 2, max: 60 }).withMessage('Subject must be 2–60 characters'),
  validate,
];

const discussionRules = [
  body('title').trim().isLength({ min: 5, max: 140 }).withMessage('Title must be 5–140 characters'),
  body('content').trim().isLength({ min: 5, max: 4000 }).withMessage('Details must be 5–4000 characters'),
  body('subject').trim().isLength({ min: 2, max: 60 }).withMessage('Subject must be 2–60 characters'),
  validate,
];

const answerRules = [
  body('content').trim().isLength({ min: 2, max: 2000 }).withMessage('Answer must be 2–2000 characters'),
  validate,
];

const resourceRules = [
  body('title').trim().isLength({ min: 2, max: 120 }).withMessage('Title must be 2–120 characters'),
  body('url')
    .trim()
    .isURL({ protocols: ['http', 'https'], require_protocol: true })
    .withMessage('Enter a valid URL starting with http:// or https://'),
  body('subject').trim().isLength({ min: 2, max: 60 }).withMessage('Subject must be 2–60 characters'),
  validate,
];

const sessionRules = [
  body('title').trim().isLength({ min: 3, max: 120 }).withMessage('Title must be 3–120 characters'),
  body('subject').trim().isLength({ min: 2, max: 60 }).withMessage('Subject must be 2–60 characters'),
  body('scheduledAt').isISO8601().withMessage('Enter a valid date and time'),
  body('meetingLink')
    .optional({ values: 'falsy' })
    .customSanitizer(normalizeLink)
    .isURL({ protocols: ['http', 'https'], require_protocol: true })
    .withMessage('Meeting link must be a valid http(s) URL'),
  validate,
];

module.exports = {
  validate,
  registerRules,
  loginRules,
  groupRules,
  discussionRules,
  answerRules,
  resourceRules,
  sessionRules,
};
