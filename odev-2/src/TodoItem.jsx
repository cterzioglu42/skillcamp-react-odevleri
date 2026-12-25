import { useState } from "react";

export default function TodoItem({ todo, onUpdate, onRemove }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const save = () => {
    if (!editing) return;
    setEditing(false);
    if (draft.trim()) onUpdate(todo.id, { text: draft.trim() });
    else onRemove(todo.id);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") save();
    if (e.key === "Escape") {
      setDraft(todo.text);
      setEditing(false);
    }
  };

  return (
    <li className={[todo.done && "completed", editing && "editing"].filter(Boolean).join(" ")}>
      <div className="view">
        <input className="toggle" type="checkbox" checked={todo.done} onChange={() => onUpdate(todo.id, { done: !todo.done })} />
        <label onDoubleClick={() => { setDraft(todo.text); setEditing(true); }}>{todo.text}</label>
        <button className="destroy" aria-label="Delete" onClick={() => onRemove(todo.id)} />
      </div>
      {editing && <input className="edit" value={draft} autoFocus onChange={(e) => setDraft(e.target.value)} onBlur={save} onKeyDown={onKeyDown} />}
    </li>
  );
}
