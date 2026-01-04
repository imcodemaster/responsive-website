import React from 'react'
import './Navbar.css'


function Navbar() {
  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-light bg-light internal">
      <a className="navbar-brand title" href="#">Brand Name</a>
      <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNavDropdown">
        <ul className="navbar-nav mainNav">
          <li className="nav-item active">
            <a className="nav-link" href="#home">Home <span className="sr-only">(current)</span></a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#about">About</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#service">Service</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#features">Features</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#testimonial">Testimonial</a>
          </li> 
          <li className="nav-item">
            <a className="nav-link" href="#contact">Contact</a>
          </li> 
        </ul>
      </div>
</nav>
    </>
  )
}

export default Navbar