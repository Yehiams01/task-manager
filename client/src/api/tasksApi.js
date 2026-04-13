const BASE_URL = '/api/tasks';

export async function fetchTasks() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error(`Failed to fetch tasks: ${res.statusText}`);
  const data = await res.json();
  return data.tasks;
}

export async function createTask({ title, description }) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description }),
  });
  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || 'Failed to create task');
  }
  const data = await res.json();
  return data.task;
}

export async function updateTask(id, updates) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || 'Failed to update task');
  }
  const data = await res.json();
  return data.task;
}

export async function deleteTask(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || 'Failed to delete task');
  }
}
