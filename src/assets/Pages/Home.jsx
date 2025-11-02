import React from 'react'
import Header from '../Components/Header/Header'
import ProductCarousel from '../Components/ProductCarusel/ProductCarousel.jsx'
import UnoSec from '../Components/Sections/UnoSec/UnoSec.jsx'
import ParticleBackground from '../Components/ParticleBackground/ParticleBackground .jsx'


const Home = () => {
  return (
    <div>
      <ParticleBackground/>
      <ProductCarousel/>
      <UnoSec />
    </div>
  )
}

export default Home
