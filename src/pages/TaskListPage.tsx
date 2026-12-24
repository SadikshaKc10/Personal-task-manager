import { Link } from 'react-router';
import { ConfirmButton } from '../components/ConfirmButton';
import { Message } from '../components/Message';
import { PageHeading } from '../components/PageHeading';
import { TaskCard } from '../components/TaskCard';
import { useTaskStore } from '../store/taskStore';

export function TaskListPage() {
  const tasks = useTaskStore((state) => state.tasks);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  return (
    <>
      <PageHeading title="My Tasks" />
      <p>Note: changes are lost when you refresh the page.</p>
      {tasks.length === 0 && <Message text="No tasks yet." />}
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