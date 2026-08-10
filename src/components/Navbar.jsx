import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <div className='navbar'>
      <h2>navbar</h2>
     <div className='btns'>
    
    <Link to='/'>Home</Link>
    <Link to='/about'>About</Link>
    <Link to='/product'>Product</Link>
    <Link to='/contact'>Contact</Link>
     </div>
     </div>
    </div>
  )
}

export default Navbar
