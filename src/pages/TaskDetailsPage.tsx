import { Link, useParams } from 'react-router';
import { TaskCard } from '../components/TaskCard';
import { useTaskStore } from '../store/taskStore';

export function TaskDetailsPage() {
  const tasks = useTaskStore((state) => state.tasks);
  const { id } = useParams();
  const task = tasks.find((t) => t.id === Number(id));

  if (!task) return <p>Task not found.</p>;

  return (
    <>
      <h1>Task details</h1>
      <TaskCard task={task} />
      <Link to={`/tasks/${task.id}/edit`}>Edit this task</Link>{' '}
      <Link to="/">Back to my tasks</Link>
    </>
  );
}