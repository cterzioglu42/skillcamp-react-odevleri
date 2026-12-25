import { useEffect, useState } from "react";
import TodoItem from "./TodoItem.jsx";

const STORAGE_KEY = "todos";
const FILTERS = { all: () => true, active: (t) => !t.done, completed: (t) => t.done };
const initialTodos = [
  { id: 1, text: "Learn JavaScript", done: true },
  { id: 2, text: "Learn React", done: false },
  { id: 3, text: "Have a life!", done: false },
];

export default function App() {
  const [todos, setTodos] = useState(() => JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? initialTodos);
  const [filter, setFilter] = useState("all");
  const [text, setText] = useState("");

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(todos)), [todos]);

  const activeCount = todos.filter(FILTERS.active).length;

  const addTodo = (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text: text.trim(), done: false }]);
    setText("");
  };
  const update = (id, changes) => setTodos(todos.map((t) => (t.id === id ? { ...t, ...changes } : t)));
  const remove = (id) => setTodos(todos.filter((t) => t.id !== id));
  const toggleAll = () => setTodos(todos.map((t) => ({ ...t, done: activeCount > 0 })));

  return (
    <section className="todoapp">
      <header className="header">
        <h1>todos</h1>
        <form onSubmit={addTodo}>
          <input className="new-todo" placeholder="What needs to be done?" value={text} onChange={(e) => setText(e.target.value)} autoFocus />
        </form>
      </header>

      {todos.length > 0 && (
        <>
          <section className="main">
            <input id="toggle-all" className="toggle-all" type="checkbox" checked={activeCount === 0} onChange={toggleAll} />
            <label htmlFor="toggle-all">Mark all as complete</label>
            <ul className="todo-list">
              {todos.filter(FILTERS[filter]).map((todo) => (
                <TodoItem key={todo.id} todo={todo} onUpdate={update} onRemove={remove} />
              ))}
            </ul>
          </section>

          <footer className="footer">
            <span className="todo-count">
              <strong>{activeCount}</strong> {activeCount === 1 ? "item" : "items"} left
            </span>
            <ul className="filters">
              {Object.keys(FILTERS).map((name) => (
                <li key={name}>
                  <a href="#" className={filter === name ? "selected" : ""} onClick={(e) => { e.preventDefault(); setFilter(name); }}>
                    {name[0].toUpperCase() + name.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
            {activeCount < todos.length && (
              <button className="clear-completed" onClick={() => setTodos(todos.filter(FILTERS.active))}>
                Clear completed
              </button>
            )}
          </footer>
        </>
      )}
    </section>
  );
}
