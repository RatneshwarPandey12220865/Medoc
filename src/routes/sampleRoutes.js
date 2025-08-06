const express = require('express');
const { addSample, markCollected, getAgentSamples } = require('../controllers/sampleController');
const { auth } = require('../middleware/auth');
const router = express.Router();

router.post('/samples', addSample);
router.put('/samples/:id/collect', auth, markCollected);
router.get('/agents/me/samples', auth, getAgentSamples);

module.exports = router;