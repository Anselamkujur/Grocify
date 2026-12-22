import React from 'react'
import logo from '../assets/logo.png'
import cart from '../assets/cart.png'
// import bgImage from '../assets/image.png'

const Navbar = () => {
  return (
    <div className="container w-full h-14 flex items-center justify-between px-6 py-2">
      <img className="w-24" src={logo} alt="" />
      <ul className='w-full flex items-center gap-5 justify-center   text-white '>
        <li>Home</li>
        <li>About</li>
        <li>Features</li>
        <li>Contacts</li>
      </ul>
      <img className="w-8" src={cart} alt="" />
    </div>


  )
}

export default Navbar
