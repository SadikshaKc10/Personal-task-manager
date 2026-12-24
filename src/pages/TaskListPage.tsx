import { Link } from 'react-router';
import { ConfirmButton } from '../components/ConfirmButton';
import { TaskCard } from '../components/TaskCard';
import { useTaskStore } from '../store/taskStore';

export function TaskListPage() {
  const tasks = useTaskStore((state) => state.tasks);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  return (
    <>
      <h1>My Tasks</h1>
      <p>Note: changes are lost when you refresh the page.</p>
      {tasks.length === 0 && <p>No tasks yet.</p>}
      {tasks.map((task) => (
        <div key={task.id}>
          <TaskCard task={task} />
          <Link to={`/tasks/${task.id}`}>View task {task.id}</Link>{' '}
          <Link to={`/tasks/${task.id}/edit`}>Edit task {task.id}</Link>{' '}
          <ConfirmButton
            label={`Delete task ${task.id}`}
            onConfirm={() => deleteTask(task.id)}
          />
        </div>
      ))}
    </>
  );
}