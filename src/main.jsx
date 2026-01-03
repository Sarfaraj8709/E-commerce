import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from "react-router-dom"
import { AppProvider } from './Context/ProductContext/ProductContext.jsx'
import { CartProvider } from './Context/ProductContext/CartContext/CartContext.jsx'
import {Auth0Provider} from '@auth0/auth0-react'

createRoot(document.getElementById('root')).render(
  
      
       <BrowserRouter>
      
       <AppProvider> 
         <CartProvider><App /></CartProvider>
       </AppProvider>
   </BrowserRouter>
   
  
    
 
)
