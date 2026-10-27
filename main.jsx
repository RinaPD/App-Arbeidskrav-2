import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  return (
    <div>
      <h1>TiU – Turappen</h1>
      <p>Studentoppgave ved USN</p>
      <p>Her skal vi vise hyttene våre.</p>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);