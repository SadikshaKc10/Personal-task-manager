import { useState, type FormEvent } from 'react';
import { Navigate } from 'react-router';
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
      <h1>Log in</h1>
      <p>Demo only: do not use a real password.</p>

      <label htmlFor="username">Username</label>
      <input id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
      {username && username.trim().length < 3 && <p role="alert">Use at least 3 characters.</p>}

      <label htmlFor="password">Password</label>
      <input id="password" type="password" value={password}
        onChange={(e) => setPassword(e.target.value)} />
      {password && password.length < 6 && <p role="alert">Use at least 6 characters.</p>}

      <button type="submit" disabled={!valid}>Log in</button>
    </form>
  );
}