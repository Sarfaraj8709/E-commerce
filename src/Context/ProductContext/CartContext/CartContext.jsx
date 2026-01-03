import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({children})=>{
  
   const [cart, setCart] = useState(() => {
  try {
    const storedCart = localStorage.getItem("cart");
    return storedCart ? JSON.parse(storedCart) : [];
  } catch (error) {
    console.error("Cart parse error:", error);
    localStorage.removeItem("cart");
    return [];
  }
});

    // save cart to local storage 
    useEffect(()=>{
        localStorage.setItem("cart",JSON.stringify(cart));
    },[cart])

    const addToCart = (product, quantity) =>{
       setCart((pre)=>{
        const existingItem = pre.find(item => item.id=== product.id);

        if(existingItem){
            return pre.map(item => item.id ===product.id ? {...item,quantity:item.quantity+quantity}:item)
        }
        return [...pre,{...product, quantity}];
       })
    };

    // Delete function

    const removeFromCart = (id) =>{
        setCart(pre => pre.filter(item => item.id!==id))
    }

    return (
    <CartContext.Provider value={{cart,addToCart,removeFromCart}}>
        {children}
    </CartContext.Provider>
  )
}



export const useCartContext = () =>{
   return useContext(CartContext)
}