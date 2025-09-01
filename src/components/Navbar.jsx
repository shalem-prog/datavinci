import React, { useState } from "react";
import { FaUser, FaSearch, FaShoppingCart, FaBars } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav>

      <button className="nav-btn">WHICH MANUKA IS FOR ME?</button>


      <div className="desktop-links">
        <span>Shop</span>
        <span>Explore</span>
      </div>


      <div className="hamburger" onClick={() => setOpen(!open)}>☰</div>


      <div className="logo">
        <img src="/zee.png" alt="logo" />
      </div>


      <div className="nav-links">
        <span>About</span>
        <span>Rewards</span>
        <span>Contact</span>
      </div>

 
      <div className="icons">
        <FaUser className="icon" />
        <FaSearch className="icon" />
        <div className="cart">
          <FaShoppingCart className="icon" />
          <span className="badge">0</span>
        </div>
      </div>

  
      {open && (
        <div className="mobile-menu">
          <span>Shop</span>
          <span>Explore</span>
          <span>About</span>
          <span>Rewards</span>
          <span>Contact</span>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
