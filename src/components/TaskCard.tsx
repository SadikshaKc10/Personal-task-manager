import type { Task } from '../types/task';

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  return (
    <article>
      <h2>{task.title}</h2>
      <p>Priority: {task.priority}</p>
      <p>Due: {task.dueDate}</p>
      <p>{task.completed ? 'Done' : 'Not done'}</p>
    </article>
  );
}