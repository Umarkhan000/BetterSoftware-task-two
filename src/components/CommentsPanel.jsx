import React, { useEffect, useState } from 'react';
import {
  fetchTasks,
  createTask,
  fetchComments,
  createComment,
  updateComment,
  deleteComment,
} from '../services/commentsService';

export default function CommentsPanel() {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [comments, setComments] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newCommentBody, setNewCommentBody] = useState('');
  const [editing, setEditing] = useState({}); // {id: body}

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    const data = await fetchTasks();
    setTasks(data || []);
    if (data && data.length > 0 && !selectedTask) {
      setSelectedTask(data[0].id);
    }
  }

  useEffect(() => {
    if (selectedTask) loadComments(selectedTask);
    else setComments([]);
  }, [selectedTask]);

  async function loadComments(taskId) {
    const data = await fetchComments(taskId);
    setComments(data || []);
  }

  async function handleCreateTask(e) {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    await createTask({ title: newTaskTitle, description: '' });
    setNewTaskTitle('');
    await loadTasks();
  }

  async function handleCreateComment(e) {
    e.preventDefault();
    if (!newCommentBody.trim() || !selectedTask) return;
    await createComment(selectedTask, { body: newCommentBody, author: 'You' });
    setNewCommentBody('');
    await loadComments(selectedTask);
  }

  async function handleSaveEdit(commentId) {
    const body = editing[commentId];
    if (!body || !body.trim()) return;
    await updateComment(commentId, { body });
    setEditing(prev => ({ ...prev, [commentId]: undefined }));
    await loadComments(selectedTask);
  }

  async function handleDelete(commentId) {
    if (!window.confirm('Delete comment?')) return;
    await deleteComment(commentId);
    await loadComments(selectedTask);
  }

  return (
    <div style={{ padding: 16, maxWidth: 800 }}>
      <h2>Tasks & Comments</h2>

      <section style={{ marginBottom: 12 }}>
        <form onSubmit={handleCreateTask}>
          <input
            placeholder='New task title'
            value={newTaskTitle}
            onChange={e => setNewTaskTitle(e.target.value)}
            style={{ marginRight: 8 }}
          />
          <button type='submit'>Create Task</button>
        </form>
      </section>

      <section style={{ marginBottom: 12 }}>
        <label>
          Select task:
          <select
            value={selectedTask || ''}
            onChange={e => setSelectedTask(Number(e.target.value))}
            style={{ marginLeft: 8 }}
          >
            <option value=''>-- no task --</option>
            {tasks.map(t => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </label>
      </section>

      <section style={{ marginBottom: 12 }}>
        <h3>Comments</h3>
        <form onSubmit={handleCreateComment}>
          <input
            placeholder='Write a comment'
            value={newCommentBody}
            onChange={e => setNewCommentBody(e.target.value)}
            style={{ width: '60%', marginRight: 8 }}
          />
          <button type='submit' disabled={!selectedTask}>
            Add Comment
          </button>
        </form>

        <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
          {comments.map(c => (
            <li key={c.id} style={{ border: '1px solid #ddd', padding: 8, marginTop: 8 }}>
              <div>
                <strong>{c.author || 'Anonymous'}</strong> — <em>{new Date(c.created_at).toLocaleString()}</em>
              </div>

              {editing[c.id] !== undefined ? (
                <div>
                  <input
                    value={editing[c.id]}
                    onChange={e => setEditing(prev => ({ ...prev, [c.id]: e.target.value }))}
                    style={{ width: '70%', marginRight: 8 }}
                  />
                  <button onClick={() => handleSaveEdit(c.id)}>Save</button>
                  <button onClick={() => setEditing(prev => ({ ...prev, [c.id]: undefined }))}>Cancel</button>
                </div>
              ) : (
                <div>
                  <p style={{ whiteSpace: 'pre-wrap' }}>{c.body}</p>
                  <button onClick={() => setEditing(prev => ({ ...prev, [c.id]: c.body }))}>Edit</button>
                  <button onClick={() => handleDelete(c.id)} style={{ marginLeft: 8 }}>
                    Delete
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
