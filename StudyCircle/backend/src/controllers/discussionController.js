const Discussion = require('../models/Discussion');

const populateDiscussion = (query) =>
  query.populate('createdBy', 'name').populate('answers.createdBy', 'name');

exports.listDiscussions = async (req, res) => {
  res.json(await populateDiscussion(Discussion.find().sort({ createdAt: -1 })));
};

exports.createDiscussion = async (req, res) => {
  const discussion = await Discussion.create({
    title: req.body.title,
    content: req.body.content,
    subject: req.body.subject,
    createdBy: req.userId,
  });
  res.status(201).json(await populateDiscussion(Discussion.findById(discussion._id)));
};

exports.addAnswer = async (req, res) => {
  const discussion = await Discussion.findById(req.params.id);
  if (!discussion) return res.status(404).json({ message: 'Discussion not found' });

  discussion.answers.push({ content: req.body.content, createdBy: req.userId });
  await discussion.save();

  res.status(201).json(await populateDiscussion(Discussion.findById(discussion._id)));
};
