import express from 'express';
import { getTask } from '../Controllers/getTask.js';
import { addTask } from '../Controllers/addTask.js';
import { deleteTask } from '../Controllers/deleteTask.js';
import { updateTask } from '../Controllers/updateTask.js';

const taskRoutes=express.Router();

taskRoutes.get("/getTask",getTask);
taskRoutes.post("/addTask",addTask);
taskRoutes.put("/updateTask/:id",updateTask);
taskRoutes.delete("/deleteTask/:id",deleteTask);

export default taskRoutes;