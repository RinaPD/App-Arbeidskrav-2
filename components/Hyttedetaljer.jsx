import { useParams, Link } from "react-router-dom";
import { useState } from "react";

function HytteDetaljer({ hytter, leggTilIHandlekurv }) {
  const { id } = useParams();
  const [ankomst, setAnkomst] = useState("");
  const [avreise, setAvreise] = useState("");
  const iDag = new Date().toLocaleDateString("sv-SE");
  const antallNetter = ankomst && avreise
  ? Math.max(0, (Date.parse(avreise) - Date.parse(ankomst)) / 86400000)
  : 0;

  

  const hytte = hytter.find(
    (h) => h.id === Number(id)
  );

  if (!hytte) {
    return <p>Fant ikke hytten.</p>;
  }
  const totalPris = antallNetter * hytte.prisPrNatt;
  function handleBestilling(e) {
  e.preventDefault();

  if (antallNetter <= 0) {
    return;
  }

  const bestilling = {
    hytteId: hytte.id,
    navn: hytte.navn,
    ankomst: ankomst,
    avreise: avreise,
    antallNetter: antallNetter,
    totalPris: totalPris
  };

  leggTilIHandlekurv(bestilling);
}
  
  return (
    <div>
      <h2>{hytte.navn}</h2>
      <img
        className="hytte-detalj-bilde"
        src={import.meta.env.BASE_URL + hytte.image}
        alt={`Bilde av ${hytte.navn}`}
      />
      <p>Sted: {hytte.lokasjon}</p>
      <p>Sengeplasser: {hytte.sengeplasser}</p>
      <p>Pris per natt: {hytte.prisPrNatt} kr</p>
      <p>{hytte.beskrivelse}</p>
      <h3>Bestill hytte</h3>

<form onSubmit={handleBestilling}>
  <label htmlFor="ankomst">Ankomst:</label>
  <input
    type="date"
    id="ankomst"
    min={iDag}
    value={ankomst}
    onChange={(e) => {
  setAnkomst(e.target.value);
  setAvreise("");
}}
    required
  />

  <label htmlFor="avreise">Avreise:</label>
  <input
    type="date"
    id="avreise"
    min={
      ankomst
        ? new Date(Date.parse(ankomst) + 86400000)
            .toISOString()
            .slice(0, 10)
        : iDag
    }
    value={avreise}
    onChange={(e) => setAvreise(e.target.value)}
    required
  />

  <p>Antall netter: {antallNetter}</p>
  <p>Totalpris: {totalPris} kr</p>
    <button
      className="legg-til-handlekurv"
      type="submit"
      disabled={antallNetter <= 0}
    >
      Legg til i handlekurv
    </button>
</form>

      <Link className="tilbake-hytter" to="/hytter">
        <span aria-hidden="true">←</span>
        Tilbake til alle hytter
      </Link>
    </div>
  );
}

export default HytteDetaljer;
