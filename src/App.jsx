import { useState } from 'react'
import './App.css'
import Sidebar from './components/sidebar/Sidebar'
import Home from './components/home/Home'
import About from './components/about/About'
import Resume from './components/resume/Resume'
import Services from './components/services/Services'
import Portfolio from './components/portfolio/Portfolio'
import Pricing from './components/Pricing/Pricing'
import Testamonials from './components/testamonials/Testamonials'
import Contact from './components/contact/Contact'
import Blog from './components/blog/Blog'

function App() {

  return (
    <>
      <Sidebar />
      <main className='main'>
        <Home />
        <About />
        <Services />
        <Resume />
        <Portfolio />
        <Pricing />
        <Testamonials />
        <Blog />
        <Contact />
      </main>
    </>
  )
}

export default App
