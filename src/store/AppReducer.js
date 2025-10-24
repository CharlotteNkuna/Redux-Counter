import {INCREASE_COUNT,DECREASE_COUNT, RESET, FETCH_PRODUCTS} from './actions';

export default function AppReducer(state, action){
    switch (action.type) {
        case INCREASE_COUNT: //this is state name - our state is counter
            //copy everything from state, inside change the counter to increae
            return{...state, counter: state.counter++}; //what we want our state to do

        case DECREASE_COUNT: //this is state name
            //copy everything from state, inside change the counter to decrease
            return{...state, counter: state.counter--}; //what we want our state to do
    
        case RESET: //this is state name
            //copy everything from state, inside reset the counter to 0
            return{...state, counter: 0}; //what we want our state to do

        case FETCH_PRODUCTS:
            return {...state, products: action.payload} //we use payload because it needs a function/ will look for it at AppState

        default:
            return state;
    }
}