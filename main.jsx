import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [items, setItems] = useState([
    "Vanskelighetsgrad",
    "Varighet",
    "Type tur",
    "Startdato",
  ]);
  const [inputValue, setInputValue] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [melding, setMelding] = useState("");

  function addItem(event) {
    event.preventDefault();
    const value = inputValue.trim();

    if (!value) {
      setErrorMessage("Skriv inn et element først.");
      return;
    }

    setItems((currentItems) => [...currentItems, value]);
    setInputValue("");
    setErrorMessage("");
  }

  function bestillHytte() {
    setMelding("Hytte bestilt!");
  }

  return (
    <div className="layout">
      <header className="header">TiU – Turplattform (Studentprosjekt USN)</header>

      <nav className="navbar">
        <ul>
          <li>Turer</li>
          <li>Hytter</li>
          <li>Kart</li>
          <li>Chat</li>
          <li>Annonser</li>
        </ul>
      </nav>

      <aside className="sidebar">
        <h3>Filtre</h3>
        <h1>Finn din neste tur</h1>

        <form onSubmit={addItem}>
          <input
            type="text"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder="Legg til listeelement"
            aria-label="Listeelement"
          />
          <button type="submit">Legg til element</button>
        </form>

        <div id="error" role="status">{errorMessage || "\u00a0"}</div>

        <ul id="liste">
          {items.map((item, index) => (
            <li key={`${item}-${index}`}>{item}</li>
          ))}
        </ul>
      </aside>

      <main className="content">
        <h2>Kartvisning</h2>
        <p>Her vises kartet, turer, hytter og filtrerte resultater.</p>
        <h1>TiU – Turappen</h1>
        <p>Studentoppgave ved USN</p>
        <p>Her skal vi vise hyttene våre.</p>
        <button type="button" onClick={bestillHytte}>Bestill hytte</button>
        <p>{melding}</p>
      </main>

      <footer className="footer">
        <p>© 2026 Turistforeningen i Utopia – Studentprosjekt USN</p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);