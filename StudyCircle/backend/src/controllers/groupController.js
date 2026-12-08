const Group = require('../models/Group');

const populateGroup = (query) =>
  query.populate('createdBy', 'name department').populate('members', 'name');

exports.listGroups = async (req, res) => {
  res.json(await populateGroup(Group.find().sort({ createdAt: -1 })));
};

exports.createGroup = async (req, res) => {
  const group = await Group.create({
    name: req.body.name,
    subject: req.body.subject,
    description: String(req.body.description || '').slice(0, 500),
    createdBy: req.userId,
    members: [req.userId],
  });
  res.status(201).json(await populateGroup(Group.findById(group._id)));
};

exports.joinGroup = async (req, res) => {
  const group = await populateGroup(
    Group.findByIdAndUpdate(req.params.id, { $addToSet: { members: req.userId } }, { new: true })
  );
  if (!group) return res.status(404).json({ message: 'Group not found' });
  res.json(group);
};

exports.leaveGroup = async (req, res) => {
  const group = await populateGroup(
    Group.findByIdAndUpdate(req.params.id, { $pull: { members: req.userId } }, { new: true })
  );
  if (!group) return res.status(404).json({ message: 'Group not found' });
  res.json(group);
};
