interface FormFieldProps {
  id: string;
  label: string;
  type?: 'text' | 'password';
  value: string;
  error: string;
  onChange: (value: string) => void;
}

export function FormField({ id, label, type = 'text', value, error, onChange }: FormFieldProps) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} />
      {error && <p role="alert">{error}</p>}
    </>
  );
}