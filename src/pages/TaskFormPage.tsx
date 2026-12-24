import { useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useTaskStore } from '../store/taskStore';
import type { Task } from '../types/task';

export function TaskFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, addTask, updateTask } = useTaskStore();
  const existing = tasks.find((t) => t.id === Number(id));

  const [title, setTitle] = useState(existing?.title ?? '');
  const [priority, setPriority] = useState<Task['priority']>(existing?.priority ?? 'Medium');
  const [dueDate, setDueDate] = useState(existing?.dueDate ?? '');
  const [completed, setCompleted] = useState(existing?.completed ?? false);
  const [touched, setTouched] = useState({ title: false, dueDate: false });

  if (id && !existing) return <p>Task not found.</p>;

  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD

  let titleError = '';
  if (!title.trim()) titleError = 'Enter a title.';
  else if (title.trim().length < 3) titleError = 'Title needs at least 3 characters.';
  else if (title.trim().length > 50) titleError = 'Title must be 50 characters or fewer.';

  let dateError = '';
  if (!dueDate) dateError = 'Choose a due date.';
  else if (dueDate < today && dueDate !== existing?.dueDate) dateError = 'Due date cannot be in the past.';

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (titleError || dateError) return;
    const data = { title: title.trim(), priority, dueDate, completed };
    if (existing) updateTask({ ...data, id: existing.id });
    else addTask(data);
    navigate('/');
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1>{existing ? 'Edit task' : 'Add task'}</h1>

      <label htmlFor="title">Title</label>
      <input id="title" value={title} onChange={(e) => setTitle(e.target.value)}
        onBlur={() => setTouched((t) => ({ ...t, title: true }))} />
      {touched.title && titleError && <p role="alert">{titleError}</p>}

      <label htmlFor="priority">Priority</label>
      <select id="priority" value={priority}
        onChange={(e) => setPriority(e.target.value as Task['priority'])}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <label htmlFor="dueDate">Due date</label>
      <input id="dueDate" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)}
        onBlur={() => setTouched((t) => ({ ...t, dueDate: true }))} />
      {touched.dueDate && dateError && <p role="alert">{dateError}</p>}

      <label>
        <input type="checkbox" checked={completed} onChange={(e) => setCompleted(e.target.checked)} />
        Completed
      </label>

      <button type="submit" disabled={Boolean(titleError || dateError)}>Save task</button>
    </form>
  );
}