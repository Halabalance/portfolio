import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <nav className={`navbar ${open ? "open" : ""}`}>
      <NavLink to="/" className="navbar-brand" onClick={closeMenu}>
        Halabalance
      </NavLink>

      <button
        type="button"
        className="navbar-toggle"
        aria-label="Toggle navigation menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="navbar-toggle-bar" />
        <span className="navbar-toggle-bar" />
        <span className="navbar-toggle-bar" />
      </button>

      <div className="navbar-links">
        <div className="navbar-separator" />
        <NavLink to="/" end className={linkClass} onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/accomplishments" className={linkClass} onClick={closeMenu}>
          Accomplishments
        </NavLink>
        <NavLink to="/Projects" className={linkClass} onClick={closeMenu}>
          Projects
        </NavLink>
        <NavLink to="/interests" className={linkClass} onClick={closeMenu}>
          Interests
        </NavLink>
        <NavLink to="/contact" className={linkClass} onClick={closeMenu}>
          Contact
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
