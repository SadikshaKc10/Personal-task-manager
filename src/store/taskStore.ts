import { create } from 'zustand';
import { fetchTasks } from '../services/taskService';
import type { Task } from '../types/task';

interface TaskStore {
  tasks: Task[];
  status: 'idle' | 'loading' | 'success' | 'error';
  loadTasks: () => Promise<void>;
  deleteTask: (id: number) => void;
  addTask: (task: Omit<Task, 'id'>) => void;
updateTask: (task: Task) => void;
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],
  status: 'idle',
  addTask: (task) =>
  set((state) => ({
    tasks: [...state.tasks, { ...task, id: Math.max(0, ...state.tasks.map((t) => t.id)) + 1 }],
  })),
updateTask: (task) =>
  set((state) => ({ tasks: state.tasks.map((t) => (t.id === task.id ? task : t)) })),
  deleteTask: (id) =>
    set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })),
  loadTasks: async () => {
    if (get().status === 'loading' || get().status === 'success') return;
    set({ status: 'loading' });
    try {
      set({ tasks: await fetchTasks(), status: 'success' });
    } catch {
      set({ status: 'error' });
    }
  },
}));