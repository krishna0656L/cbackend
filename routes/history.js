const express = require('express');
const pool = require('../db');

const router = express.Router();

// POST /api/history — Add new detection
router.post('/', async (req, res) => {
  const { user_id, people_count } = req.body;

  if (!user_id || !people_count) {
    return res.status(400).json({ message: 'Missing fields' });
  }

  try {
    await pool.query(
      'INSERT INTO detection_history (user_id, people_count) VALUES (?, ?)',
      [user_id, people_count]
    );
    res.status(201).json({ message: 'Detection recorded' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/history?userId=1 — Get user history
router.get('/', async (req, res) => {
  const { userId } = req.query;

  try {
    const [rows] = await pool.query(
      'SELECT * FROM detection_history WHERE user_id = ? ORDER BY timestamp DESC',
      [userId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
