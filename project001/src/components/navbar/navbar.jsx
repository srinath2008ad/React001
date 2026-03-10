import React from 'react'
import './navbar.css'

const Navbar = () => {
  return (
    <div className='navbar '>
      <div className='navbar-top component'>
        <h1 className='logo'>SmartStore</h1>
        <div className='search'> 
            <input type="text" />
            <button>Search</button>
        </div>
        <ul className='stores-help'>
            <li>stores</li>
            <li>help</li>
        </ul>
        <ul className='account-cart'>
            <li>Account</li>
            <li>cart</li>
        </ul>
      </div>
      <ul className='navbar-bottom component'>
        <li>HOME</li>
        <li>ABOUT</li>
        <li>CATEGORY</li>
        <li>PRODUCT DETAILS</li>
        <li>CART</li>
        <li>CHECKOUT</li>
        <li>DROPDOWN</li>
        <li>MEGAMENU1</li>
        <li>MEGAMENU2</li>
        <li>CONTACT</li>
      </ul>
    </div>
  )
}

export default Navbar
