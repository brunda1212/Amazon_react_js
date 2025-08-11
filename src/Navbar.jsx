import React from 'react'
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div>
      <nav > 
        <Link to="/Home" style={{color:"white",padding:"5px"}}>Home</Link>
        <Link to="/About" style={{color:"white",padding:"5px"}}>About </Link>
        <Link to="/Contact" style={{color:"white",padding:"5px"}}>Contact</Link>
        <Link to="/Login" style={{color:"white",padding:"5px"}}>Login</Link>
      </nav>
    </div>
  )
}

export default Navbar
