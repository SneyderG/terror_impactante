import { Header } from './components/Header'
import { Home } from './pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'



export const App = () => {
  return(
    <>
    <BrowserRouter>

    <Header />

    </BrowserRouter>
    

    </>
  )
}
