const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/profile', authMiddleware, (req, res) => {
  res.json({
    message: 'Protected route accessed successfully',
    user: req.user,
  });
});

router.get('/dashboard', authMiddleware, (req, res) => {
  res.json({
    stats: {
      alerts: 3,
      activeSessions: 1,
      pendingTasks: 2,
    },
    user: req.user,
  });
});

module.exports = router;
