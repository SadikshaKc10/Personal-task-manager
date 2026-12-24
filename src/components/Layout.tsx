import { useEffect } from 'react';
import { Link, Outlet } from 'react-router';
import { useAuthStore } from '../store/authStore';
import { useTaskStore } from '../store/taskStore';

export function Layout() {
  const { status, loadTasks } = useTaskStore();
  const { token, logout } = useAuthStore();

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  return (
    <>
      <header>
        <nav>
          <Link to="/">My Tasks</Link>
          <Link to="/tasks/new">Add task</Link>
          {token && <button type="button" onClick={logout}>Log out</button>}
        </nav>
      </header>
      <main>
        {(status === 'idle' || status === 'loading') && <p role="status">Loading tasks...</p>}
        {status === 'error' && <p role="alert">Could not load tasks. Please refresh.</p>}
        {status === 'success' && <Outlet />}
      </main>
    </>
  );
}