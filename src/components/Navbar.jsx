import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">⬡ Peltekis Pavlos</Link>

      <div className="links">
        <Link to="/services">Υπηρεσίες</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/about">Σχετικά</Link>
        <Link to="/contact">Επικοινωνία</Link>
      </div>

      <Link className="nav-btn" to="/contact">
        Ας συνεργαστούμε
      </Link>
    </nav>
  );
}

export default Navbar;