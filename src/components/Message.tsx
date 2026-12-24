export function Message({ text }: { text: string }) {
  return <p role="status">{text}</p>;
}