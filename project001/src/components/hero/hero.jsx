import React from 'react'
import './hero.css'

const Hero = () => {
  return (
    <div className='hero component'>
      <p className='premium-colletion'>P R E M I U M   C O L L E C T I O N</p> 
      <h1 className='hero-title'>Elevate Your Everyday Style</h1>
      <p className='hero-description'>Curabitur aliquet quam id dui posuere blandit. Nulla porttitor accumsan tincidunt. Praesent sapien massa, convallis a pellentesque nec, egestas non nisi.</p>
      <div className='hero-buttons'>
        <button className='button1'>Explore Collection</button>
        <button className='button2'>View Categories</button>
      </div>
    </div>
  )
}

export default Hero
