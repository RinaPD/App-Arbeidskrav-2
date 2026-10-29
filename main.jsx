import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./css/style.css";
import hytter from "./Hytteinfo.json";
import HytteListe from "./components/HytteListe";
import HytteDetaljer from "./components/Hyttedetaljer";
import Handlekurv from "./components/Handlekurv";

function App() {
  const [items, setItems] = useState([
    "Vanskelighetsgrad",
    "Varighet",
    "Type tur",
    "Startdato",
  ]);

  const [inputValue, setInputValue] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [handlekurv, setHandlekurv] = useState([]);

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

  function leggTilIHandlekurv(bestilling) {
    setHandlekurv((forrigeHandlekurv) => [
      ...forrigeHandlekurv,
      bestilling,
    ]);
  }

  function fjernFraHandlekurv(index) {
    setHandlekurv((forrigeHandlekurv) =>
      forrigeHandlekurv.filter((bestilling, i) => i !== index)
    );
  }

  return (
    <div className="layout">
      <header className="header">
        TiU – Turplattform (Studentprosjekt USN)
      </header>

      <nav className="navbar">
        <ul>
          <li>Turer</li>
          <li>
            <Link to="/hytter">Hytter</Link>
          </li>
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

        <div id="error" role="status">
          {errorMessage || "\u00a0"}
        </div>

        <ul id="liste">
          {items.map((item, index) => (
            <li key={`${item}-${index}`}>{item}</li>
          ))}
        </ul>
      </aside>

      <main className="content">
        <img
         src="/bilder/snøfjell.jpeg"
         alt="Fjellandskap"
         style={{ width: "100%", maxHeight: "200px", objectFit: "cover" }}
        />
        <h1>TiU – Turappen</h1>
        <p>Studentoppgave ved USN</p>

        <Link to="/handlekurv">
          Handlekurv ({handlekurv.length})
        </Link>

        <Routes>
          <Route
            path="/"
            element={<HytteListe hytter={hytter} />}
          />

          <Route
            path="/hytter"
            element={<HytteListe hytter={hytter} />}
          />

          <Route
            path="/hytter/:id"
            element={
              <HytteDetaljer
                hytter={hytter}
                leggTilIHandlekurv={leggTilIHandlekurv}
              />
            }
          />

          <Route
            path="/handlekurv"
            element={
              <Handlekurv
                handlekurv={handlekurv}
                fjernFraHandlekurv={fjernFraHandlekurv}
              />
            }
          />
        </Routes>
      </main>

      <footer className="footer">
        <p>
          © 2026 Turistforeningen i Utopia – Studentprosjekt USN
        </p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);