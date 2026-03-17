import React from 'react'
import { Header } from './components/Header'
import { Home } from './pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { BannerInicio } from './components/BannerInicio'
import { ListaPopular } from './components/ListaPopular'
import { Misterio } from './components/Misterio'
import { Terror } from './components/Terror'
import { Suspenso } from './components/Suspenso'






export const App = () => {

  return (
    <>
      <BrowserRouter>
        
        
        <Routes>
          <Route path="/misterio" element={<Misterio />} />
          <Route path="/terror" element={<Terror />} />
          <Route path="/Suspenso" element={<Suspenso />} />
          <Route path="/" element={<Home />} />
        </Routes>


      </BrowserRouter>


    </>
  )
}
