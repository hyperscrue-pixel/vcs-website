export function Textarea(props) {
  return <textarea {...props} className={`w-full border rounded-lg px-3 py-2 ${props.className}`} />;
}