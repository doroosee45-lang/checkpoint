import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Nav.css";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg fixed-top py-3 custom-navbar">
      <div className="container">

        {/* LOGO */}
        <Link className="navbar-brand fw-bold fs-3" to="/">
          <i className="fa-solid fa-bag-shopping me-2"></i>
          ShopModern
        </Link>

        {/* TOGGLER */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
          aria-controls="navMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* MENU */}
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto align-items-center gap-3">

            {/* LINKS */}
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/add">
                Add Movie
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/dashboard">
                Dashboard
              </NavLink>
            </li>

            {/* COMPTE DROPDOWN */}
            <li className="nav-item dropdown">
              <Link
                className="btn btn-account rounded-pill px-4 dropdown-toggle"
                to="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="fa-solid fa-user me-1"></i>
                Compte
              </Link>

              <ul className="dropdown-menu dropdown-menu-end account-menu shadow-lg">
                <li>
                  <Link className="dropdown-item" to="/login">
                    <i className="fa-solid fa-right-to-bracket me-2"></i>
                    Se connecter
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/register">
                    <i className="fa-solid fa-user-plus me-2"></i>
                    S’inscrire
                  </Link>
                </li>
              </ul>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
