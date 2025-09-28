import { useState } from 'react'
import GestorProductos from './assets/compnents/GestorProductos'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
   <GestorProductos />
  )
}

export default App
