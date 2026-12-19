/** Status label: a symbol and a word, never colour alone. */
export default function Status({ kind = "muted", children }) {
  return <span className={`status status--${kind}`}>{children}</span>;
}
