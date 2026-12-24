import { useNavigate, useParams } from 'react-router';
import { BackLink } from '../components/BackLink';
import { ConfirmButton } from '../components/ConfirmButton';
import { Message } from '../components/Message';
import { PageHeading } from '../components/PageHeading';
import { TaskCard } from '../components/TaskCard';
import { useTaskStore } from '../store/taskStore';

export function TaskDetailsPage() {
  const { tasks, deleteTask } = useTaskStore();
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find((t) => t.id === Number(id));

  if (!task) return <><Message text="Task not found." /><BackLink /></>;

  return (
    <>
      <PageHeading title="Task details" />
      <TaskCard task={task} />
      <ConfirmButton label="Delete task" onConfirm={() => { deleteTask(task.id); navigate('/'); }} />
      <BackLink />
    </>
  );
}