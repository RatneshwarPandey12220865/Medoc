const Hospital = require('../models/hospitalModel');

const addHospital = async (req, res) => {
  try {
    const { name, address } = req.body;
    if (!name || !address) {
      return res.status(400).json({ error: 'Name and address are required.' });
    }
    const hospital = new Hospital({ name, address });
    await hospital.save();
    res.status(201).json({ message: 'Hospital added.' });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};

const listHospitals = async (req, res) => {
  try {
    const hospitals = await Hospital.find();
    res.json(hospitals);
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};

module.exports = { addHospital, listHospitals };