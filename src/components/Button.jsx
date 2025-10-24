import React, { useContext } from 'react'
import AppContext from '../store/APPContext'
import {INCREASE_COUNT,DECREASE_COUNT, RESET} from '../store/actions';


function Button() {
    //messenger: receive dispatch
    const {dispatch, countUp} = useContext(AppContext);

  return (
    <div>
      <button onClick={countUp}>UP</button> 
      <button onClick={()=> dispatch ({type: DECREASE_COUNT})}>DOWN</button>
      <button onClick={()=> dispatch ({type: RESET})}>RESET</button>
    </div>
  )
}

export default Button
