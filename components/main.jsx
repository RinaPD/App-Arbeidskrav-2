import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "../Css/style.css";
import { hentHytter } from "./api";
import HytteListe from "./HytteListe";
import HytteDetaljer from "./Hyttedetaljer";
import Handlekurv from "./Handlekurv";

function App() {
// hyttedata
  const [hytter, setHytter] = useState([]);
  const [laster, setLaster] = useState(true);
  const [hytteFeil, setHytteFeil] = useState("");
// handlekurv
  const [handlekurv, setHandlekurv] = useState([]);
//filtrering
   const [items, setItems] = useState([
    "Vanskelighetsgrad",
    "Varighet",
    "Type tur",
    "Startdato",

  ]);

  const [inputValue, setInputValue] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  //heter hyttedata fra REST API
  useEffect(() => {
    async function lastHytter() {
      try {
        const data = await hentHytter();
        setHytter(data);
      } catch (error) {
        setHytteFeil(error.message);
      } finally {
        setLaster(false);
      }
    }

    lastHytter();
  }, []);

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

        <div className="handlekurv-lenke-omrade">
          <Link
            className="handlekurv-lenke"
            to="/handlekurv"
            aria-label={`Handlekurv, ${handlekurv.length} bestillinger`}
          >
            <svg
              className="handlekurv-ikon"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="19" r="1.4" fill="currentColor" />
              <circle cx="18" cy="19" r="1.4" fill="currentColor" />
            </svg>
            <span>Handlekurv</span>
            <span className="handlekurv-antall">{handlekurv.length}</span>
          </Link>
        </div>
        {laster && <p>Laster hytter...</p>}

        {hytteFeil && <p role="alert">{hytteFeil}</p>}
      {!laster && !hytteFeil && (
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
        )}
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