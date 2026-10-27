import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import hytter from "./HytteInfo.json";

function App() {
  const [valgtHytte, setValgtHytte] = useState(null);
  return (
    <div>
      <h1>TiU – Turappen</h1>
      <p>Studentoppgave ved USN</p>
      <p>Her er våre hytter:</p>
      {valgtHytte ? (
  <div>
    <h2>{valgtHytte.navn}</h2>
    <p>{valgtHytte.lokasjon}</p>
    <p>{valgtHytte.beskrivelse}</p>

    <button onClick={() => setValgtHytte(null)}>
      Tilbake til alle hytter
    </button>
  </div>
) : (
  <div className="hytte-liste">
  {hytter.map((hytte, index) => (
    <div
  key={index}
  className="hytte-kort"
  onClick={() => setValgtHytte(hytte)}
>
      <h2>{hytte.navn}</h2>
      <p>{hytte.lokasjon}</p>
      <p>{hytte.beskrivelse}</p>
    </div>
  ))}
    </div>
  )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);