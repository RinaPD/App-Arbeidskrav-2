import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";

import Handlekurv from "./components/Handlekurv.jsx";
import HandlekurvLenke from "./components/HandlekurvLenke.jsx";
import HytteDetaljer from "./components/Hyttedetaljer.jsx";
import HytteListe from "./components/HytteListe.jsx";
import Footer from "./components/layout/Footer.jsx";
import Header from "./components/layout/Header.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import Sidebar from "./components/layout/Sidebar.jsx";
import { hentHytter } from "./services/api.js";

function App() {
  const [hytter, setHytter] = useState([]);
  const [laster, setLaster] = useState(true);
  const [hytteFeil, setHytteFeil] = useState("");
  const [handlekurv, setHandlekurv] = useState([]);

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
      <Header />
      <Navbar />
      <Sidebar />

      <main className="content">
        <img
          src={import.meta.env.BASE_URL + "Bilder/snøfjell.jpeg"}
          alt="Fjellandskap"
          style={{ width: "100%", maxHeight: "200px", objectFit: "cover" }}
        />
        <h1>TiU – Turappen</h1>
        <p>Studentoppgave ved USN</p>

        <HandlekurvLenke antall={handlekurv.length} />

        {laster && <p>Laster hytter...</p>}
        {hytteFeil && <p role="alert">{hytteFeil}</p>}

        {!laster && !hytteFeil && (
          <Routes>
            <Route path="/" element={<HytteListe hytter={hytter} />} />
            <Route path="/hytter" element={<HytteListe hytter={hytter} />} />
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

      <Footer />
    </div>
  );
}

export default App;
