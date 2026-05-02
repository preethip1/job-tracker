const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  getJobs,
  createJob,
  updateJob,
  deleteJob,
  getStats
} = require('../controllers/jobController');

router.use(authMiddleware);

router.get('/', getJobs);
router.post('/', createJob);
router.put('/:id', updateJob);
router.delete('/:id', deleteJob);
router.get('/stats', getStats);

module.exports = router;