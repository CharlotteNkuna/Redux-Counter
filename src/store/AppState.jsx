
//out courier component for dispatching all actions to the app

import { React, useEffect, useReducer } from 'react'
import AppContext from './APPContext' //we want to make sure dispatcher work when called
import AppReducer from './AppReducer'
import { INCREASE_COUNT,DECREASE_COUNT, RESET, FETCH_PRODUCTS } from './actions'

function AppState({children}) {
    const initialState = {
        counter:0, //state variable 
        products: []
    }

    function countUp(){
        dispatch({type:INCREASE_COUNT})
    }

    useEffect(()=>{
        fetch("https://dummyjson.com/products") //fetching from API. link from dummyjson
        .then((response)=> response.json() //converting the response to JSON file
        )
        .then((data) => dispatch({type:FETCH_PRODUCTS, payload: data.products})) // type-send data tp products. 
        //now type has a function
    },[]) //fetching data array must be empty 

    //create a dispatcher with reducer in 2 parameters(state,actions need to be taken)
    //we replace setState with dispatch
    const [state, dispatch] = useReducer(AppReducer, initialState) //const-courier

  return (
    //courier's vehicle.
    //it must pass state and dispatch it
    <AppContext.Provider
    value={{ //parsing values
        state, 
        dispatch,
        countUp,
        counter: state.counter,
         products: state.products
    }}
    >
        {children}
    </AppContext.Provider> //parsing everything as a child
  )
}

export default AppState
