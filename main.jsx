import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./style.css";
import hytter from "./HytteInfo.json";
import HytteListe from "./components/HytteListe";
import HytteDetaljer from "./components/Hyttedetaljer";
import Handlekurv from "./components/Handlekurv";

function App() {
  const [handlekurv, setHandlekurv] = useState([]);

  function leggTilIHandlekurv(bestilling) {
    setHandlekurv((forrigeHandlekurv) => [
      ...forrigeHandlekurv,
      bestilling
    ]);
  }

  function fjernFraHandlekurv(index) {
    setHandlekurv((forrigeHandlekurv) =>
      forrigeHandlekurv.filter((bestilling, i) => i !== index)
    );
  }

  return (
    <div>
      <h1>TiU – Turappen</h1>
      <p>Studentoppgave ved USN</p>
      <p>Her er våre hytter:</p>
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
    />}
/>     </Routes>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);