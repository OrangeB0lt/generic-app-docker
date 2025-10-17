import React, { useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function App() {
  const [health, setHealth] = useState(null);
  const [db, setDb] = useState(null);

  const ping = async (path) => {
    const r = await fetch(`${API}${path}`);
    return r.json();
  };

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24 }}>
      <h1>React ↔ FastAPI starter</h1>
      <p>API base: {API}</p>

      <button onClick={async () => setHealth(await ping("/health"))}>
        Check API /health
      </button>{" "}
      <button onClick={async () => setDb(await ping("/db/health"))}>
        Check DB /db/health
      </button>

      <pre>{JSON.stringify({ health, db }, null, 2)}</pre>
    </div>
  );
}