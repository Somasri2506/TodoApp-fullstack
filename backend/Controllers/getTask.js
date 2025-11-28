import db from "../Config/db.js";

export const getTask = (req,res) => {
    const sql = "SELECT * FROM todolist";
    db.query(sql, (err,result) => {
        if(err) {
            console.error("Error in fetching all task:", err);
            res.status(500).send("Error in fetching");
        } else {
            res.status(200).json(result);
        }
    });
};