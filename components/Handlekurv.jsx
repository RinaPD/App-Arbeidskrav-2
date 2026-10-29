function Handlekurv({ handlekurv, fjernFraHandlekurv }) {

  const samletPris = handlekurv.reduce(
  (sum, bestilling) => sum + bestilling.totalPris,
  0
);
  return (
    <div>
      <h2>Handlekurv</h2>
      {handlekurv.length === 0 && (
  <p>Handlekurven din er tom.</p>
)}
      <p>Antall bestillinger: {handlekurv.length}</p>

      {handlekurv.map((bestilling, index) => (
  <div key={index} className="handlekurv-kort">
    <h3>{bestilling.navn}</h3>
    <p>Ankomst: {bestilling.ankomst}</p>
    <p>Avreise: {bestilling.avreise}</p>
    <p>Antall netter: {bestilling.antallNetter}</p>
    <p>Pris: {bestilling.totalPris} kr</p>
    <button onClick={() => fjernFraHandlekurv(index)}>
  Fjern bestilling
</button>
  </div>
))}
  <h3>Samlet totalpris: {samletPris} kr</h3>
    </div>
  );
}

export default Handlekurv;