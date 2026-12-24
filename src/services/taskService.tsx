import type { Task } from '../types/task';

export async function fetchTasks(): Promise<Task[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/tasks.json`);
  if (!response.ok) throw new Error('Could not load tasks');
  return response.json();
}