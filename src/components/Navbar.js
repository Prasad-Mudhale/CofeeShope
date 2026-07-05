import React from "react";

function Navbar({ view, setView, isAdminAuthenticated }) {
  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={() => setView("home")}>CoffeeT Cafe</div>
      <ul className="nav-links">
        <li>
          <button className={view === "home" ? "active" : ""} onClick={() => setView("home")}>
            Home
          </button>
        </li>
        <li>
          <button className={view === "menu" ? "active" : ""} onClick={() => setView("menu")}>
            Menu & Catalog
          </button>
        </li>
        <li>
          {isAdminAuthenticated ? (
            <button className={view === "admin-dashboard" ? "active" : ""} onClick={() => setView("admin-dashboard")}>
              Dashboard
            </button>
          ) : (
            <button className={view === "admin-login" ? "active" : ""} onClick={() => setView("admin-login")}>
              Admin Login
            </button>
          )}
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;