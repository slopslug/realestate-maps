import { NavLink } from "react-router-dom";

export function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark"
      style={{
        backgroundColor: "#1e3c72",
        padding: "0.75rem 1rem",
        flexShrink: 0,
      }}
    >
      <div className="container-fluid">
        <NavLink
          className="navbar-brand"
          to="/"
          style={{
            fontWeight: "bold",
            fontSize: "1.25rem",
          }}
        >
          🏠 Á.L.B. Ingatlanügynökség
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="collapse navbar-collapse"
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink
                className="nav-link"
                to="/"
              >
                Kezdőlap
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link"
                to="/listings"
              >
                Kínálat
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link"
                to="/map"
              >
                Térkép
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link"
                to="/new"
              >
                Új hirdetés
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
