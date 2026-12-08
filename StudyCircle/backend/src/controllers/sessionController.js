const StudySession = require('../models/StudySession');

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

// "Upcoming" = starting from 24 hours ago onward, so a session that just began is still visible.
exports.listSessions = async (req, res) => {
  const sessions = await StudySession.find({ scheduledAt: { $gte: new Date(Date.now() - ONE_DAY_MS) } })
    .populate('createdBy', 'name')
    .sort({ scheduledAt: 1 });
  res.json(sessions);
};

exports.createSession = async (req, res) => {
  const session = await StudySession.create({
    title: req.body.title,
    subject: req.body.subject,
    scheduledAt: new Date(req.body.scheduledAt),
    meetingLink: String(req.body.meetingLink || '').slice(0, 1000),
    createdBy: req.userId,
  });
  res.status(201).json(await session.populate('createdBy', 'name'));
};
