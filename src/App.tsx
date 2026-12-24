import { HashRouter, Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { TaskListPage } from './pages/TaskListPage';
import { TaskDetailsPage } from './pages/TaskDetailsPage';
import { TaskFormPage } from './pages/TaskFormPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoginPage } from './pages/LoginPage';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<TaskListPage />} />
          <Route path="/tasks/new" element={<TaskFormPage key="new" />} />
          <Route path="/tasks/:id" element={<TaskDetailsPage />} />
          <Route path="/tasks/:id/edit" element={<TaskFormPage key="edit" />} />
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/login" element={<LoginPage />} />
<Route element={<ProtectedRoute />}>
  <Route path="/" element={<TaskListPage />} />
  <Route path="/tasks/new" element={<TaskFormPage key="new" />} />
  <Route path="/tasks/:id" element={<TaskDetailsPage />} />
  <Route path="/tasks/:id/edit" element={<TaskFormPage key="edit" />} />
</Route>
<Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}