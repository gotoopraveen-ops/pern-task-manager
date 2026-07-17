// All routes here are "protected" — see index.js, requireAuth runs first.
// req.userId is set by that middleware, so every query is scoped to the logged-in user.
const express = require("express");
const pool = require("../db");

const router = express.Router();

// GET /api/tasks — list the logged-in user's tasks
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC",
      [req.userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not fetch tasks" });
  }
});

// POST /api/tasks — create a task
router.post("/", async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });

  try {
    const result = await pool.query(
      "INSERT INTO tasks (user_id, title) VALUES ($1, $2) RETURNING *",
      [req.userId, title]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not create task" });
  }
});

// PUT /api/tasks/:id — toggle done / edit title
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, is_done } = req.body;

  try {
    const result = await pool.query(
      `UPDATE tasks SET title = COALESCE($1, title), is_done = COALESCE($2, is_done)
       WHERE id = $3 AND user_id = $4 RETURNING *`,
      [title, is_done, id, req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not update task" });
  }
});

// DELETE /api/tasks/:id
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      "DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING *",
      [id, req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not delete task" });
  }
});

module.exports = router;
