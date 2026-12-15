import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import Handlekurv from "./components/Handlekurv.jsx";
import HytteDetaljer from "./components/Hyttedetaljer.jsx";
import HytteListe from "./components/HytteListe.jsx";
import Footer from "./components/layout/Footer.jsx";
import Header from "./components/layout/Header.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import Sidebar from "./components/layout/Sidebar.jsx";
import { hentHytter } from "./services/api.js";

function App() {
  const location = useLocation();

  const visFiltre =
    location.pathname === "/" || location.pathname === "/hytter";
  const [hytter, setHytter] = useState([]);
  const [laster, setLaster] = useState(true);
  const [hytteFeil, setHytteFeil] = useState("");
  const [handlekurv, setHandlekurv] = useState([]);

  // State for søk og filtrering
  const [sok, setSok] = useState("");
  const [fylke, setFylke] = useState("");
  const [gjester, setGjester] = useState("");
  const [maksPris, setMaksPris] = useState("");
  const [sortering, setSortering] = useState("");

  // Henter hytter fra API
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

  // Handlekurv
  function leggTilIHandlekurv(bestilling) {
    setHandlekurv((forrigeHandlekurv) => [...forrigeHandlekurv, bestilling]);
  }

  function fjernFraHandlekurv(index) {
    setHandlekurv((forrigeHandlekurv) =>
      forrigeHandlekurv.filter((bestilling, i) => i !== index),
    );
  }

  // Genererer en liste over tilgjengelige fylker
  const fylker = [
    ...new Set(hytter.map((hytte) => hytte.lokasjon.split(",").pop().trim())),
  ].sort((a, b) => a.localeCompare(b, "nb"));

  // Filtrerer hyttene etter valgte kriterier
  const filtrerteHytter = hytter.filter((hytte) => {
    const matcherSok =
      hytte.navn.toLowerCase().includes(sok.toLowerCase().trim()) ||
      hytte.lokasjon.toLowerCase().includes(sok.toLowerCase().trim());

    const matcherFylke =
      fylke === "" || hytte.lokasjon.split(",").pop().trim() === fylke;

    const matcherGjester =
      gjester === "" || hytte.sengeplasser >= Number(gjester);

    const matcherPris =
      maksPris === "" || Number(hytte.prisPrNatt) <= Number(maksPris);

    return matcherSok && matcherFylke && matcherGjester && matcherPris;
  });

  // Sorterer de filtrerte hyttene
  if (sortering === "prisLav") {
    filtrerteHytter.sort((a, b) => Number(a.prisPrNatt) - Number(b.prisPrNatt));
  } else if (sortering === "prisHoy") {
    filtrerteHytter.sort((a, b) => Number(b.prisPrNatt) - Number(a.prisPrNatt));
  } else if (sortering === "navn") {
    filtrerteHytter.sort((a, b) => a.navn.localeCompare(b.navn, "nb"));
  }

  // Nullstiller alle filtre
  function nullstillFiltre() {
    setSok("");
    setFylke("");
    setGjester("");
    setMaksPris("");
    setSortering("");
  }

  return (
    <div className={`layout ${!visFiltre ? "uten-sidebar" : ""}`}>
      <Header />
      <Navbar antall={handlekurv.length} />

      {visFiltre && (
        <Sidebar
          sok={sok}
          setSok={setSok}
          fylke={fylke}
          setFylke={setFylke}
          fylker={fylker}
          gjester={gjester}
          setGjester={setGjester}
          maksPris={maksPris}
          setMaksPris={setMaksPris}
          sortering={sortering}
          setSortering={setSortering}
          nullstillFiltre={nullstillFiltre}
        />
      )}

      <main className="content">
        {visFiltre && (
          <section className="hero">
            <img
              className="hero-bilde"
              src={import.meta.env.BASE_URL + "Bilder/snøfjell.jpeg"}
              alt="Fjellandskap"
            />

            <h1>Utforsk våre hytter</h1>
            <p>Finn ditt neste opphold blant fjell, skog og sjø.</p>
          </section>
        )}

        {laster && <p>Laster hytter...</p>}
        {hytteFeil && <p role="alert">{hytteFeil}</p>}

        {!laster && !hytteFeil && (
          <Routes>
            <Route path="/" element={<HytteListe hytter={filtrerteHytter} />} />

            <Route
              path="/hytter"
              element={<HytteListe hytter={filtrerteHytter} />}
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

      <Footer />
    </div>
  );
}

export default App;
