import { useState } from "react";
import emojiList from "./emojiList.js";

export default function App() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const results = emojiList.filter((e) => `${e.title} ${e.keywords}`.toLowerCase().includes(q));

  return (
    <div>
      <header>
        <h1>Emoji Search</h1>
      </header>
      <input aria-label="search" placeholder="Search emojis" value={query} onChange={(e) => setQuery(e.target.value)} />
      <ul>
        {results.map((e) => (
          <li key={e.title}>
            <button onClick={() => navigator.clipboard.writeText(e.symbol)} title="Click to copy">
              <span aria-hidden="true">{e.symbol}</span> {e.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
