const express = require('express');
const { addHospital, listHospitals } = require('../controllers/hospitalController');
const router = express.Router();

router.post('/hospitals', addHospital);
router.get('/hospitals', listHospitals);

module.exports = router;