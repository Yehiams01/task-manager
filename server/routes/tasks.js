const { Router } = require('express');
const store = require('../store/taskStore');

const router = Router();
const VALID_STATUSES = ['pending', 'ongoing', 'completed'];

// GET /api/tasks
router.get('/', (req, res) => {
  res.json({ tasks: store.getAll() });
});

// POST /api/tasks
router.post('/', (req, res) => {
  const { title, description } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const task = store.add({ title, description });
  res.status(201).json({ task });
});

// PATCH /api/tasks/:id
router.patch('/:id', (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;

  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Invalid status value' });
  }

  const task = store.update(id, req.body);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.json({ task });
});

// DELETE /api/tasks/:id
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const removed = store.remove(id);

  if (!removed) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.json({ message: 'Task deleted' });
});

module.exports = router;
