import React from "react";
import { NavLink } from "react-router-dom";
import "./NavBar.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="nav-inner">
        {/* GAUCHE */}
        <NavLink to="/" className="logo">
          Mov
        </NavLink>

        {/* DROITE */}
        <div className="links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/add">
            Add Movie
          </NavLink>
          <NavLink to="/dashboard">
            Dashboard
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
