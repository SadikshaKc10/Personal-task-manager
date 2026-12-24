import { useState, type FormEvent } from 'react';
import { Navigate } from 'react-router';
import { FormField } from '../components/FormField';
import { PageHeading } from '../components/PageHeading';
import { useAuthStore } from '../store/authStore';

export function LoginPage() {
  const { token, login } = useAuthStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const valid = username.trim().length >= 3 && password.length >= 6;

  if (token) return <Navigate to="/" replace />;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (valid) login();
  }

  return (
    <form onSubmit={handleSubmit}>
      <PageHeading title="Log in" />
      <p>Demo only: do not use a real password.</p>

      <FormField id="username" label="Username" value={username} onChange={setUsername}
        error={username && username.trim().length < 3 ? 'Use at least 3 characters.' : ''} />
      <FormField id="password" label="Password" type="password" value={password} onChange={setPassword}
        error={password && password.length < 6 ? 'Use at least 6 characters.' : ''} />

      <button type="submit" disabled={!valid}>Log in</button>
    </form>
  );
}