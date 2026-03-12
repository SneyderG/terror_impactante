import React from 'react'
import { Header } from '../components/Header'
import { BannerInicio } from '../components/BannerInicio'
import { ListaPopular } from '../components/ListaPopular'

export const Home = () => {
  return (
    <>
      <div
        className=""
        style={{
          backgroundImage: "url('/public/hauntedd.png')",
          backgroundSize: "cover",
          backgroundPosition: "center"

        }}
      >

        <Header />
        <BannerInicio 
          categoria="Terror" titulo="Haunted" usuario="1058" temporada="#7 temporadas" formato="TV-ME" popular="#1 En Show colombia" />
        <ListaPopular />
      </div>
    </>
  )
}
