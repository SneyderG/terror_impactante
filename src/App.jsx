import { Header } from './components/Header'
import { Home } from './pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { BannerInicio } from './components/BannerInicio'
import { ListaPopular } from './components/ListaPopular'



export const App = () => {
  return(
    <>
    <BrowserRouter>

    

    <Home />
    

    </BrowserRouter>
    

    </>
  )
}
