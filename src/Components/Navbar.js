import React from 'react'
import Logo1 from '../../src/Logo1.png'

export default function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg sticky-top"
      style={{ backgroundColor: "#FFF8E7" }}
    >
      <div className="container">

        {/* Logo + Name */}
        <a className="navbar-brand d-flex align-items-center" href="#">
          <img
            src={Logo1}
            alt="logo"
            className="me-2"
          />
          <strong style={{ color: "#0D47A1" }}>
            Earthmai Foundation
          </strong>
        </a>

        {/* Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div
          className="collapse navbar-collapse justify-content-center"
          id="navbarContent"
        >
          <ul className="navbar-nav mb-2 mb-lg-0">

            <li className="nav-item">
              <a className="nav-link" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Events</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Volunteers</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Blogs</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Contact Us</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">About Us</a>
            </li>

          </ul>
        </div>

        {/* Donate Button */}
        <div className="d-none d-lg-block">
          <button
            className="btn btn-warning rounded-pill px-4"
          >
            Donate Now
          </button>
        </div>

      </div>
    </nav>
 

  )
}
