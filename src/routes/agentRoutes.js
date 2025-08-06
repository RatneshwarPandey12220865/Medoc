const express = require('express');
const { register, login } = require('../controllers/agentController');
const router = express.Router();

router.post('/agents/register', register);
router.post('/agents/login', login);

module.exports = router;