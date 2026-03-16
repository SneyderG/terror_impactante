import React from 'react'
import { Header } from '../components/Header'
import { BannerInicio } from '../components/BannerInicio'
import { ListaPopular } from '../components/ListaPopular'
import { CardPopular } from '../components/CardPopular'

export const Home = () => {
  return (
    <>
      <div
        className=""
        style={{
          backgroundImage: "url('/public/star1.png')",
          backgroundSize: "cover",
          backgroundPosition: "center"

        }}
      >

        <Header />
        <BannerInicio
          categoria="Slouthi Original" titulo="Rise OF X" usuario="780" temporada="#3 temporadas" formato="TV-ME" popular="#4 En Show colombia" />



        <div className="container mt-5">
          <h3 style={{ color: "#ffffff", fontFamily: "'Terrorplate'", }}>Popular En Colombia</h3>

          <div className="d-flex gap-2">
            <CardPopular img = "./star1.png"/>
            <CardPopular  img = "./star2.png" />
            <CardPopular  img = "./star3.jpg" />
            <CardPopular img = "star4.jpg" />
            <CardPopular img = "star5.webp" />
            
          </div>
        </div>



      </div>
    </>
  )
}
