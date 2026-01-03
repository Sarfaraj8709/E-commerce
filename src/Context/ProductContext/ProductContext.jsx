// create context
//provider
// consumer => useContext hook

import { createContext, useContext, useEffect, useReducer } from "react";
import axios from 'axios'
import reducer from '../../Reducer/ProductReducer'

const AppContext = createContext();

const API = "https://fakestoreapi.com/products";

const initialState = {
    isLoading: false,
    isError: false,
    products: [],
    featureProducts: []
}

const AppProvider = ({children}) =>{

    const [state, dispatch] = useReducer(reducer, initialState)

    const getProducts = async(url)=>{
       dispatch({type: "SET_LOADING"});

       try{
         const res = await axios.get(url);
        const products = await res.data;
        console.log(products);
         dispatch({
            type: "SET_PRODUCTS",
            payload: products
         })
       }
       catch(error){
         dispatch({type : "SET_ERROR"});
       }
    };

    useEffect(() =>{
        getProducts(API);
    },[])

    return(
        <AppContext.Provider value={{...state}}>{children}</AppContext.Provider>
    )
};

//custom hook global
const useProductContext = () =>{
    return useContext(AppContext)
}

export {AppProvider, AppContext, useProductContext};

