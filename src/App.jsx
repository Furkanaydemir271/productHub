import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'

function App() {

  return (
    <div className='app'>
      <Navbar />
      <Hero />
      <div className='footerDiv'>
        <Footer />
      </div>
    </div>
  )
}

export default App
