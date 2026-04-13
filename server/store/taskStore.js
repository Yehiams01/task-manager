let tasks = [];
let nextId = 1;

function getAll() {
  return [...tasks];
}

function getById(id) {
  return tasks.find((t) => t.id === id);
}

function add({ title, description }) {
  const task = {
    id: nextId++,
    title: title.trim(),
    description: description ? description.trim() : '',
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  return task;
}

function update(id, updates) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return null;
  if (updates.status !== undefined) task.status = updates.status;
  if (updates.title !== undefined) task.title = updates.title.trim();
  if (updates.description !== undefined) task.description = updates.description.trim();
  return task;
}

function remove(id) {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}

module.exports = { getAll, getById, add, update, remove };
