import React from 'react'

export default function Navbar() {
  return (
    <header>
      <div className="container">
        <nav className="navbar">
          <div className="logo">
              <i className="fas fa-palette logo-icon"></i>
              JENNYLYN BAJAN
          </div>
          <ul className="nav-links">
              <li><a href="#home" className="active">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
          </ul>
          <div className="menu-toggle">
              <i className="fas fa-bars"></i>
          </div>
        </nav>
      </div>
    </header>
  )
}
