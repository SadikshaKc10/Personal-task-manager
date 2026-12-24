import { useState } from 'react';
import { Link } from 'react-router';
import { ConfirmButton } from '../components/ConfirmButton';
import { Message } from '../components/Message';
import { PageHeading } from '../components/PageHeading';
import { TaskCard } from '../components/TaskCard';
import { useTaskStore } from '../store/taskStore';

export function TaskListPage() {
  const tasks = useTaskStore((state) => state.tasks);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState('All');

  const shown = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(search.trim().toLowerCase()) &&
      (priority === 'All' || task.priority === priority),
  );

  return (
    <>
      <PageHeading title="My Tasks" />
      <p>Note: changes are lost when you refresh the page.</p>

      <div>
        <label htmlFor="search">Search </label>
        <input id="search" type="search" value={search}
          onChange={(e) => setSearch(e.target.value)} />{' '}
        <label htmlFor="filter">Priority </label>
        <select id="filter" value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>All</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>

      {shown.length === 0 && <Message text="No tasks found." />}
      {shown.map((task) => (
        <div key={task.id}>
          <TaskCard task={task} />
          <Link to={`/tasks/${task.id}`}>View task {task.id}</Link>{' '}
          <Link to={`/tasks/${task.id}/edit`}>Edit task {task.id}</Link>{' '}
          <ConfirmButton label={`Delete task ${task.id}`} onConfirm={() => deleteTask(task.id)} />
        </div>
      ))}
    </>
  );
}