import { Link } from "react-router-dom";

function HytteListe({ hytter }) {
  return (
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
          <p>{hytte.prisPrNatt} kr per natt</p>
        </Link>
      ))}
    </div>
  );
}

export default HytteListe;