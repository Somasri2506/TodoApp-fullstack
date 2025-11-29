require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", require("./Routes/authRoutes"));
app.use("/tasks", require("./Routes/taskRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));
