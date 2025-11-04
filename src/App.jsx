import { Route, Routes } from 'react-router-dom'
import ProductNav from './components/Nav'
import Cart from './pages/Cart'
import Login from './pages/Login'







import React from 'react'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'

function App() {
  return (
    <div>
      <ProductNav/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/product/:id' element={<ProductDetails/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/login' element={<Login/>}/>
        
      </Routes>
    </div>
  )
}

export default App
