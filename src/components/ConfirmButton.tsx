import { useState } from 'react';

interface ConfirmButtonProps {
  label: string;
  onConfirm: () => void;
}

export function ConfirmButton({ label, onConfirm }: ConfirmButtonProps) {
  const [asking, setAsking] = useState(false);

  if (!asking) {
    return <button type="button" onClick={() => setAsking(true)}>{label}</button>;
  }

  return (
    <span>
      Are you sure?{' '}
      <button type="button" onClick={onConfirm}>Yes, delete</button>
      <button type="button" onClick={() => setAsking(false)}>Cancel</button>
    </span>
  );
}