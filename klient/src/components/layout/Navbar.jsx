import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <ul>
        <li>Turer</li>
        <li>
          <Link to="/hytter">Hytter</Link>
        </li>
        <li>Kart</li>
        <li>Chat</li>
        <li>Annonser</li>
      </ul>
    </nav>
  );
}

export default Navbar;
