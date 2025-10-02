import { useState } from 'react'
import './App.css'
import Twenty from './Twenty'
import { CartProvider } from './CartContext'

function App() {

  return (
    <>
    <CartProvider>
     <Twenty/>
     </CartProvider>
    </>
  )
}

export default App
