const jwt = require('jsonwebtoken');
const Agent = require('../models/agentModel');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ error: 'No token provided.' });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const agent = await Agent.findById(decoded.id);
    if (!agent) return res.status(401).json({ error: 'Invalid token.' });
    req.agent = agent;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Please authenticate.' });
  }
};

module.exports = { auth };