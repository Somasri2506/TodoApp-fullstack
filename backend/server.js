import express from 'express';
import cors from 'cors';
import taskRoutes from './Routes/taskRoutes.js';
import db from './Config/db.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/',taskRoutes);

const PORT=3000;
app.listen(PORT, ()=> {
    console.log(`Backend listening at http://localhost:${PORT}`);
});