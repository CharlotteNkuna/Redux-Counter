import { useContext, useState } from 'react'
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
      <br></br>
      <Products></Products>
    </div>
  )
}

export default App
