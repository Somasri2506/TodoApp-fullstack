import db from '../Config/db.js';

export const addTask=  (req,res) => {
    const {task,status} = req.body;
    const sql= "INSERT INTO todolist (task,status) VALUES (?,?)";
     db.query(sql, [task,status], (err,result) => {
        if(err){
            console.error("Error in inserting task:",err);
            res.status(500).send("Error in inserting task");
        } else {
            res.status(200).send("task added successfully");
        }
     });
};