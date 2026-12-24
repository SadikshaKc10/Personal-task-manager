import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { expect, test, vi } from 'vitest';
import { ConfirmButton } from '../components/ConfirmButton';
import { TaskCard } from '../components/TaskCard';
import { LoginPage } from '../pages/LoginPage';
import { fetchTasks } from '../services/taskService';
import { useTaskStore } from '../store/taskStore';
import type { Task } from '../types/task';

const task: Task = { id: 1, title: 'Study', priority: 'High', dueDate: '2027-01-02', completed: false };

test('TaskCard shows the title', () => {
  render(<TaskCard task={task} />);
  expect(screen.getByRole('heading', { name: 'Study' })).toBeInTheDocument();
});

test('delete needs confirmation', async () => {
  const onConfirm = vi.fn();
  render(<ConfirmButton label="Delete" onConfirm={onConfirm} />);
  await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
  expect(onConfirm).not.toHaveBeenCalled();
  await userEvent.click(screen.getByRole('button', { name: 'Yes, delete' }));
  expect(onConfirm).toHaveBeenCalledOnce();
});

test('login is disabled when the form is empty', () => {
  render(<MemoryRouter><LoginPage /></MemoryRouter>);
  expect(screen.getByRole('button', { name: 'Log in' })).toBeDisabled();
});

test('fetchTasks returns tasks', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => [task] }));
  await expect(fetchTasks()).resolves.toEqual([task]);
});

test('fetchTasks reports a failure', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));
  await expect(fetchTasks()).rejects.toThrow('Could not load tasks');
});

test('deleteTask removes the task', () => {
  useTaskStore.setState({ tasks: [task] });
  useTaskStore.getState().deleteTask(1);
  expect(useTaskStore.getState().tasks).toEqual([]);
});