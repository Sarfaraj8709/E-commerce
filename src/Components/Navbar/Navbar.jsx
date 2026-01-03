import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <>
            <div className="bg-amber-200 w-full h-11 top-0"> 
                <Link to='/'>Home</Link>
                <Link to='/path'>Cart</Link>
            </div>
        </>
    )
}

export default Navbar
