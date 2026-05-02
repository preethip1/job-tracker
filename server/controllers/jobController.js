const db = require('../config/db');

exports.getJobs = (req, res) => {
  const userId = req.user.id;

  db.query(
    'SELECT * FROM jobs WHERE user_id = ?',
    [userId],
    (err, results) => {
      if (err) return res.status(500).send(err);
      res.json(results);
    }
  );
};

exports.createJob = (req, res) => {
  const userId = req.user.id;
  const { company, role, status } = req.body;

  db.query(
    'INSERT INTO jobs (user_id, company, role, status) VALUES (?, ?, ?, ?)',
    [userId, company, role, status],
    (err, result) => {
      if (err) return res.status(500).send(err);

      res.json({ id: result.insertId });
    }
  );
};

exports.updateJob = (req, res) => {
  const { id } = req.params;
  const { company, role, status } = req.body;

  db.query(
    'UPDATE jobs SET company=?, role=?, status=? WHERE id=?',
    [company, role, status, id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.json({ message: 'Updated' });
    }
  );
};

exports.deleteJob = (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM jobs WHERE id=?', [id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: 'Deleted' });
  });
};

exports.getStats = (req, res) => {
  const userId = req.user.id;

  db.query(
    'SELECT status, COUNT(*) as count FROM jobs WHERE user_id=? GROUP BY status',
    [userId],
    (err, results) => {
      if (err) return res.status(500).send(err);
      res.json(results);
    }
  );
};