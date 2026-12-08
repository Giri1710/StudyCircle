const Resource = require('../models/Resource');

exports.listResources = async (req, res) => {
  res.json(await Resource.find().populate('uploadedBy', 'name').sort({ createdAt: -1 }));
};

exports.createResource = async (req, res) => {
  const resource = await Resource.create({
    title: req.body.title,
    url: req.body.url,
    subject: req.body.subject,
    uploadedBy: req.userId,
  });
  res.status(201).json(await resource.populate('uploadedBy', 'name'));
};
