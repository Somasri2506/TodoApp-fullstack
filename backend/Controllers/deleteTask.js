import db from "../Config/db.js";

export const deleteTask =  (req,res) => {
    const {id} = req.params;
    const sql= "DELETE FROM todolist WHERE id=?";
    db.query(sql, [id], (err,result) => {
        if(err){
            console.error("Error in deleting the task");
            res.status(500).send("Error in deleting the task");
        } else {
            res.status(200).send("Task is Successfully deleted");
        }
    });
};