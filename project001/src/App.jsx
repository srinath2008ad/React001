import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/navbar/navbar';
import Hero from './components/hero/hero';
import Products from './components/products/products';
import Footer from './components/footer/footer';

function App() {
  return (
    <div>
      <div className='navbar-component'>
        <Navbar />
      </div>
      <div className='hero-component'>
        <Hero />
      </div>
      <div>
        <Products />
      </div>
      <div>
        <Footer />
      </div>
    </div>
  )
}

export default App
