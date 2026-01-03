import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth0 } from '@auth0/auth0-react'
import Login from '../Login/Login'
import Logout from '../Logout/Logout'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
 


  return (
    <>
     
      <nav className="bg-purple-300 px-4 py-3 rounded-b-sm relative shadow-xl/20 z-50">

        
        <div className="flex justify-between items-center">

          <NavLink to="/">
            <div className="w-20 h-7 rounded-full overflow-hidden shadow-xl/30">
              <img
                src="https://www.shutterstock.com/image-vector/shopping-logo-ecommerce-logotype-shooping-260nw-1978607771.jpg"
                className="w-full h-full object-cover"
              />
            </div>
          </NavLink>

          {/* Desktop menu */}
          <ul className="hidden md:flex items-center space-x-2">
            <li><Link to="/" className="hover:bg-white px-2 rounded-full font-semibold">Home</Link></li>
            <li><Link to="/about" className="hover:bg-white px-2 rounded-full font-semibold">About</Link></li>
            <li><Link to="/products" className="hover:bg-white px-2 rounded-full font-semibold">Products</Link></li>
            <li><Link to="/contact" className="hover:bg-white px-2 rounded-full font-semibold">Contact</Link></li>

            <li className="bg-blue-700 text-white px-3 py-1 rounded-full font-semibold cursor-pointer">
                
               <button  >
                Logout
           </button>
          
        
          </li>

            <li>
              <Link to="/cart" className="relative hover:bg-white px-2 py-1 rounded-full">
                <i className="fa-solid fa-cart-shopping"></i>
                <span className="absolute -top-1 -right-1 text-red-700 text-sm">10</span>
              </Link>
            </li>
          </ul>

          {/* Mobile menu icon */}
          <div
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden cursor-pointer hover:bg-white p-2 rounded-full"
          >
            <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
          </div>

        </div>

        {/* ✅ CHANGE 3: mobile dropdown absolute */}
        {menuOpen && (
          <ul className="md:hidden absolute top-full left-0 w-full bg-purple-100 rounded-b-lg shadow-md p-4 space-y-2">
            <li><Link onClick={() => setMenuOpen(false)} to="/">Home</Link></li>
            <li><Link onClick={() => setMenuOpen(false)} to="/about">About</Link></li>
            <li><Link onClick={() => setMenuOpen(false)} to="/products">Products</Link></li>
            <li><Link onClick={() => setMenuOpen(false)} to="/contact">Contact</Link></li>
            <li className="font-semibold">LOG IN</li>
            <li><Link onClick={() => setMenuOpen(false)} to="/cart">Cart (10)</Link></li>
          </ul>
        )}

      </nav>
    </>
  )
}

export default Header
