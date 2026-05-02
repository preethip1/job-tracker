const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const jobRoutes = require('./routes/jobRoutes');

const app = express();
const db = require('./config/db');

app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/jobs', jobRoutes);

app.get('/test-db', (req, res) => {
    db.query('SELECT * FROM users', (err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result);
    });
});

app.listen(4000, () => {
  console.log('Server running on port 4000');
});