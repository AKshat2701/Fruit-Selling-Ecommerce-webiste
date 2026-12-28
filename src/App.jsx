import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Menu from "./components/Menu/Menu"
import Banner from './components/Banner/Banner'

const App = () => {
  return (
    <>
        <main className='overflow-x-hidden'>
            <Navbar/>
            <Hero/>
            <Menu/>
            <Banner/>
        </main>
    </>
  )
}

export default App
