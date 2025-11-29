const express = require("express");
const router = express.Router();
const db = require("../Config/db.js");
const authenticate = require("../Middleware/authMiddleware.js");

// ================================
// GET ALL TASKS (for logged-in user)
// ================================
router.get("/", authenticate, (req, res) => {
    db.query(
        "SELECT * FROM todolist WHERE user_id = ?",
        [req.user.id],
        (err, data) => {
            if (err) return res.status(500).json({ message: "Database error" });
            res.json(data);
        }
    );
});

// ================================
// ADD TASK
// ================================
router.post("/", authenticate, (req, res) => {
    const { task, status } = req.body;

    db.query(
        "INSERT INTO todolist (task, status, user_id) VALUES (?, ?, ?)",
        [task, status, req.user.id],
        (err) => {
            if (err) return res.status(500).json({ message: "Database error" });
            res.json({ message: "Task added" });
        }
    );
});

// ================================
// UPDATE TASK
// ================================
router.put("/:id", authenticate, (req, res) => {
    const { id } = req.params;
    const { task, status } = req.body;

    db.query(
        "UPDATE todolist SET task = ?, status = ? WHERE id = ? AND user_id = ?",
        [task, status, id, req.user.id],
        (err, result) => {
            if (err) return res.status(500).json({ message: "Database error" });

            if (result.affectedRows === 0)
                return res.status(404).json({ message: "Task not found" });

            res.json({ message: "Task updated" });
        }
    );
});

// ================================
// DELETE TASK
// ================================
router.delete("/:id", authenticate, (req, res) => {
    const { id } = req.params;

    db.query(
        "DELETE FROM todolist WHERE id = ? AND user_id = ?",
        [id, req.user.id],
        (err, result) => {
            if (err) return res.status(500).json({ message: "Database error" });

            if (result.affectedRows === 0)
                return res.status(404).json({ message: "Task not found" });

            res.json({ message: "Task deleted" });
        }
    );
});

module.exports = router;
