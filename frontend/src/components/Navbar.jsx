import React from "react";
import { Link } from "react-router-dom";
import "../styles/global.css";

export default function Navbar(){
  // hide on login page
  if (window.location.pathname === "/") return null;

  return (
    <header className="header app-wrapper" role="banner">
      <div className="brand">
        <div className="logo">HS</div>
        <div>
          <h1 style={{margin:0}}>HealthSync</h1>
          <div style={{fontSize:12, color:'var(--muted)'}}>Wellness & habit tracker</div>
        </div>
      </div>

      <nav className="navlinks" role="navigation" aria-label="main">
        <Link to="/home">Home</Link>
        <Link to="/activity">Activity Tracker</Link>
        <Link to="/diet">Diet</Link>
        <Link to="/market">Marketplace</Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>
    </header>
  );
}
