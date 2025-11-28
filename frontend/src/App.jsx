// src/App.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:3000";

function App() {
  const [tasks, setTasks] = useState([]); // plural for array
  const [form, setForm] = useState({ task: "", status: "", id: "" });
  const [loading, setLoading] = useState(false);

  // fetch all tasks
  async function getTasks() {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/getTask`);
      setTasks(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("getTasks error:", err);
      alert("Failed to load tasks — check server & CORS.");
    } finally {
      setLoading(false);
    }
  }

  // add new task
  async function addTask(e) {
    e.preventDefault();
    try {
      const { task, status } = form;
      if (!task || !task.trim()) return alert("Please enter a task");
      await axios.post(`${API}/addtask`, { task: task.trim(), status: status || "pending" });
      setForm({ task: "", status: "", id: "" });
      await getTasks();
      alert("Task added");
    } catch (err) {
      console.error("addTask error:", err);
      alert("Failed to add task");
    }
  }
  // update selected task
  async function updateTask(e) {
    e.preventDefault();
    try {
      const { id, task, status } = form;
      if (!id) return alert("Please select a task to update (click Edit)");
      if (!task || !task.trim()) return alert("Please enter a task");
      await axios.put(`${API}/updatetask/${id}`, { task: task.trim(), status });
      setForm({ task: "", status: "", id: "" });
      await getTasks();
      alert("Task updated");
    } catch (err) {
      console.error("updateTask error:", err);
      alert("Failed to update task");
    }
  }

  // delete task
  async function deleteTask(id) {
    try {
      if (!window.confirm("Delete this Task?")) return;
      await axios.delete(`${API}/deletetask/${id}`);
      await getTasks();
      alert("Task deleted");
    } catch (err) {
      console.error("deleteTask error:", err);
      alert("Failed to delete Task");
    }
  }

  // populate edit form
  function startEdit(t) {
    setForm({ id: String(t.id), task: t.task, status: t.status || "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  useEffect(() => {
    getTasks();
  }, []);

  return (
    <div className="app">
      <h2>TO DO LIST</h2>

      <form className="form" onSubmit={form.id ? updateTask : addTask}>
        <h3>{form.id ? "UPDATE TASK" : "ADD TASK"}</h3>

        <input
          placeholder="Task"
          type="text"
          value={form.task}
          onChange={(e) => setForm((f) => ({ ...f, task: e.target.value }))}
        />

        <select
          value={form.status}
          onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
        >
          <option value="">-- status (optional) --</option>
          <option value="pending">pending</option>
          <option value="done">done</option>
        </select>

        <button type="submit">{form.id ? "UPDATE" : "ADD"}</button>

        {form.id && (
          <button type="button" onClick={() => setForm({ id: "", task: "", status: "" })}>
            Cancel
          </button>
        )}
      </form>

      <section className="list">
        <h3>All Tasks</h3>
        {loading ? (
          <p>Loading...</p>
        ) : tasks.length === 0 ? (
          <p>No tasks</p>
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
                    <button onClick={() => startEdit(t)}>Edit</button>{" "}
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

export default App;
