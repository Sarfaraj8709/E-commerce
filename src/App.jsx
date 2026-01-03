import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import{Route, Router, RouterProvider, Routes} from 'react-router-dom'
import Home from './Components/Home/Home'
import Navbar from './Components/Navbar/Navbar'
import Cart from './Components/Cart/Cart'
import About from './Components/About/About'
import Products from './Components/Products/Products'
import Contact from './Components/Contact/Contact'
import SingleProduct from './Components/SingleProduct/SingleProduct'
import ErrorPage from './Components/ErrorPage/ErrorPage'
import Header from './Components/Header/Header'
import Footer from './Components/Footer/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
     
          <Routes>
               <Route path='/' element={<Home/>}/>
               <Route path='/about' element={<About/>}/>
               <Route path='/products' element={<Products/>}/>
               <Route path='/contact' element={<Contact/>}/>
                <Route path='/singleproduct/:id' element={<SingleProduct/>}/>
                <Route path='/cart' element={<Cart/>}/>
                <Route path='*' element={<ErrorPage/>}/>
          </Routes>
     
      <Footer/>
    </>
  )
}

export default App
