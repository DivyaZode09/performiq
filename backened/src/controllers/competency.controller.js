const CompetencyFramework = require('../models/Competency.model');

exports.getFrameworks = async (req, res) => {
  try {
    const frameworks = await CompetencyFramework.find().populate('createdBy', 'name email').sort({ createdAt: -1 });
    res.json({ success: true, data: { frameworks } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get frameworks.' });
  }
};

exports.createFramework = async (req, res) => {
  try {
    const framework = await CompetencyFramework.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, data: { framework } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create framework.' });
  }
};

exports.updateFramework = async (req, res) => {
  try {
    const framework = await CompetencyFramework.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!framework) return res.status(404).json({ success: false, message: 'Framework not found.' });
    res.json({ success: true, data: { framework } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update framework.' });
  }
};

exports.deleteFramework = async (req, res) => {
  try {
    await CompetencyFramework.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Framework deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete framework.' });
  }
};
