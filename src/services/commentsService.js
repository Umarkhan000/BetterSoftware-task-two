const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:5000';

export async function fetchTasks() {
  const res = await fetch(`${API_BASE}/tasks`);
  return res.json();
}

export async function createTask(payload) {
  const res = await fetch(`${API_BASE}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function fetchComments(taskId) {
  const res = await fetch(`${API_BASE}/comments/task/${taskId}`);
  return res.json();
}

export async function createComment(taskId, payload) {
  const res = await fetch(`${API_BASE}/comments/task/${taskId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function updateComment(commentId, payload) {
  const res = await fetch(`${API_BASE}/comments/${commentId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function deleteComment(commentId) {
  const res = await fetch(`${API_BASE}/comments/${commentId}`, { method: 'DELETE' });
  return res.json();
}
