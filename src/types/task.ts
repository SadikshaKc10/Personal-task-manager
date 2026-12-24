export interface Task {
  id: number;
  title: string;
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
  completed: boolean;
}