function Sidebar({
  sok,
  setSok,
  fylke,
  setFylke,
  fylker,
  gjester,
  setGjester,
  maksPris,
  setMaksPris,
  sortering,
  setSortering,
  nullstillFiltre,
}) {
  return (
    <aside className="sidebar">
      <h3>Filtre</h3>
      <h1>Finn din neste hytte</h1>

      {/* Søk etter hyttenavn eller lokasjon */}
      <label htmlFor="sok">Søk etter hytte</label>
      <input
        id="sok"
        type="search"
        value={sok}
        onChange={(event) => setSok(event.target.value)}
        placeholder="Hyttenavn eller lokasjon"
      />

      {/* Filtrering på fylke */}
      <label htmlFor="fylke">Fylke</label>
      <select
        id="fylke"
        value={fylke}
        onChange={(event) => setFylke(event.target.value)}
      >
        <option value="">Alle fylker</option>

        {fylker.map((navn) => (
          <option key={navn} value={navn}>
            {navn}
          </option>
        ))}
      </select>

      {/* Filtrering på antall gjester */}
      <label htmlFor="gjester">Antall gjester</label>
      <input
        id="gjester"
        type="number"
        min="1"
        step="1"
        value={gjester}
        onChange={(event) => setGjester(event.target.value)}
        placeholder="Antall personer"
      />

      {/* Filtrering på pris */}
      <label htmlFor="maksPris">Makspris per natt (kr)</label>
      <input
        id="maksPris"
        type="number"
        min="0"
        value={maksPris}
        onChange={(event) => setMaksPris(event.target.value)}
        placeholder="Ingen makspris"
      />

      {/* Sortering */}
      <label htmlFor="sortering">Sorter etter</label>
      <select
        id="sortering"
        value={sortering}
        onChange={(event) => setSortering(event.target.value)}
      >
        <option value="">Standard</option>
        <option value="prisLav">Laveste pris først</option>
        <option value="prisHoy">Høyeste pris først</option>
        <option value="navn">Hyttenavn A–Å</option>
      </select>

      {/* Nullstilling */}
      <button type="button" onClick={nullstillFiltre}>
        Nullstill filtre
      </button>
    </aside>
  );
}

export default Sidebar;