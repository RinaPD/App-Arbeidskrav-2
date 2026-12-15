import { NavLink } from "react-router-dom";
import HandlekurvLenke from "../HandlekurvLenke.jsx";

function Navbar({ antall }) {
  return (
    <nav className="navbar">
      <ul>
        <li>Turer</li>
        <li>
          <NavLink to="/hytter">Hytter</NavLink>
        </li>
        <li>Kart</li>
        <li>Chat</li>
        <li>Annonser</li>
      </ul>

      <HandlekurvLenke antall={antall} />
    </nav>
  );
}

export default Navbar;