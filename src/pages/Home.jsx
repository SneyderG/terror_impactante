import React from 'react'
import { Header } from '../components/Header'
import { BannerInicio } from '../components/BannerInicio'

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
        <BannerInicio    />
      </div>
    </>
  )
}
