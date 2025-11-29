import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./App.css";

const API = "http://localhost:5000/tasks";

function Todo() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ task: "", status: "", id: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Attach token to every axios request
  axios.defaults.headers.common["Authorization"] =
    "Bearer " + localStorage.getItem("token");

  // If no token → redirect to login
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, []);

  // Logout function
  function logout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  // =============================
  // Fetch ALL tasks
  // =============================
  async function getTasks() {
    try {
      setLoading(true);

      const res = await axios.get(API); // GET /tasks

      setTasks(Array.isArray(res.data) ? res.data : []);

    } catch (err) {
      console.error("getTasks error:", err);

      if (err.response?.status === 401) {
        alert("Unauthorized. Please login again.");
        logout();
      } else {
        alert("Failed to load tasks.");
      }

    } finally {
      setLoading(false);
    }
  }

  // =============================
  // Add Task
  // =============================
  async function addTask(e) {
    e.preventDefault();
    try {
      if (!form.task.trim()) return alert("Please enter a task");

      await axios.post(API, {
        task: form.task.trim(),
        status: form.status || "pending"
      });

      setForm({ task: "", status: "", id: "" });
      getTasks();

    } catch (err) {
      console.error("addTask error:", err);
      alert("Failed to add task");
    }
  }

  // =============================
  // Update Task
  // =============================
  async function updateTask(e) {
    e.preventDefault();

    try {
      if (!form.id) return alert("Select a task to update");
      if (!form.task.trim()) return alert("Task is required");

      await axios.put(`${API}/${form.id}`, {
        task: form.task.trim(),
        status: form.status
      });

      setForm({ task: "", status: "", id: "" });
      getTasks();

    } catch (err) {
      console.error("updateTask error:", err);
      alert("Failed to update task");
    }
  }

  // =============================
  // Delete Task
  // =============================
  async function deleteTask(id) {
    if (!window.confirm("Delete this task?")) return;

    try {
      await axios.delete(`${API}/${id}`);

      getTasks();

    } catch (err) {
      console.error("deleteTask error:", err);
      alert("Failed to delete task");
    }
  }

  // Populate edit form
  function startEdit(task) {
    setForm({
      id: task.id,
      task: task.task,
      status: task.status
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Initial fetch
  useEffect(() => {
    getTasks();
  }, []);

  return (
    <div className="app">
      <h2>TO DO LIST</h2>

      <button style={{ marginBottom: "15px" }} onClick={logout}>
        Logout
      </button>

      <form className="form" onSubmit={form.id ? updateTask : addTask}>
        <h3>{form.id ? "UPDATE TASK" : "ADD TASK"}</h3>

        <input
          placeholder="Task"
          type="text"
          value={form.task}
          onChange={(e) => setForm({ ...form, task: e.target.value })}
        />

        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="">-- select status --</option>
          <option value="pending">Pending</option>
          <option value="done">Done</option>
        </select>

        <button type="submit">
          {form.id ? "Update" : "Add"}
        </button>

        {form.id && (
          <button type="button"
            onClick={() => setForm({ task: "", status: "", id: "" })}
          >
            Cancel
          </button>
        )}
      </form>

      <section className="list">
        <h3>All Tasks</h3>

        {loading ? (
          <p>Loading...</p>
        ) : tasks.length === 0 ? (
          <p>No tasks yet</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Task</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {tasks.map((t) => (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.task}</td>
                  <td>{t.status}</td>

                  <td>
                    <button onClick={() => startEdit(t)}>Edit</button>
                    <button onClick={() => deleteTask(t.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default Todo;
