const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/projects
router.get('/', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM projects ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/projects
router.post('/', async (req, res) => {
  const { title, description, technologies, image_url, project_url, github_url } = req.body;
  try {
    const { rows } = await pool.query(
      `INSERT INTO projects (title, description, technologies, image_url, project_url, github_url)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [title, description, technologies, image_url, project_url, github_url]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;