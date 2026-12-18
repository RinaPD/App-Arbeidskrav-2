import { Link } from "react-router-dom";

function HytteListe({ hytter }) {
  return (
    <section className="hytte-oversikt">
      <p className="resultat-teller" role="status">
        Viser {hytter.length} {hytter.length === 1 ? "hytte" : "hytter"}
      </p>

      {hytter.length === 0 ? (
        <p className="ingen-resultater">
          Ingen hytter matcher søket ditt. Prøv å endre filtrene.
        </p>
      ) : (
        <div className="hytte-liste">
          {hytter.map((hytte) => (
            <Link
              key={hytte.id}
              to={`/hytter/${hytte.id}`}
              className="hytte-kort"
            >
              <img
                className="hytte-bilde"
                src={import.meta.env.BASE_URL + hytte.image}
                alt={`Bilde av ${hytte.navn}`}
              />

              <h2>{hytte.navn}</h2>
              <p>{hytte.lokasjon}</p>
              <p>{hytte.sengeplasser} sengeplasser</p>
              <p>{hytte.prisPrNatt} kr per natt</p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export default HytteListe;