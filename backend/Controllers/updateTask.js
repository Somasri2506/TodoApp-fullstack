import db from '../Config/db.js';


export const updateTask = (req, res) => {
    const { id } = req.params;
    const { task,status } = req.body;

    const sql = "UPDATE todolist SET task=?, status=? WHERE id=?";

    db.query(sql, [task,status, id], (err, result) => {
        if (err) {
            console.error("Error in updating the task:", err);
            return res.status(500).send("Error in updating the task");
        }

        if (result.affectedRows === 0) {
            return res.status(404).send("Book not found");
        }

        res.status(200).send("task Successfully updated");
    });
};