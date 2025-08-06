const express = require('express');
require('dotenv').config();

const sampleRoutes = require('./routes/sampleRoutes');
const agentRoutes = require('./routes/agentRoutes');
const hospitalRoutes = require('./routes/hospitalRoutes');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api', sampleRoutes);
app.use('/api', agentRoutes);
app.use('/api', hospitalRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Sample Logistics API' });
});

module.exports = app;