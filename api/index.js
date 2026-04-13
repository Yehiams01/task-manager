const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// ---- In-memory store ----
let tasks = [];
let nextId = 1;

// ---- Routes ----
app.get('/api/tasks', (req, res) => {
  res.json({ tasks: [...tasks] });
});

app.post('/api/tasks', (req, res) => {
  const { title, description } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const task = {
    id: nextId++,
    title: title.trim(),
    description: description ? description.trim() : '',
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  res.status(201).json({ task });
});

app.patch('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;
  const VALID = ['pending', 'ongoing', 'completed'];

  if (status !== undefined && !VALID.includes(status)) {
    return res.status(400).json({ error: 'Invalid status value' });
  }

  const task = tasks.find((t) => t.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  if (req.body.status !== undefined) task.status = req.body.status;
  if (req.body.title !== undefined) task.title = req.body.title.trim();
  if (req.body.description !== undefined) task.description = req.body.description.trim();

  res.json({ task });
});

app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }
  tasks.splice(index, 1);
  res.json({ message: 'Task deleted' });
});

module.exports = app;
