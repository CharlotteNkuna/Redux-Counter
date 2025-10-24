import { useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AppContext from './store/APPContext'
import Button from './components/Button'
import Products  from './components/Products'
function App() {
  const {counter} = useContext(AppContext)


  return (
    <div>
      <h1>Counter: {counter}</h1>
      <Button></Button>
    
      <Products></Products>
    </div>
  )
}

export default App
