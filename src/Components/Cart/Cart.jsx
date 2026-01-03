import React, { useState } from 'react'
import { useCartContext } from '../../Context/ProductContext/CartContext/CartContext'
import FormatPrice from '../../Helper/FormatPrice';

function Cart() {

    const {cart, removeFromCart} = useCartContext();

    

    if(cart.length === 0){
        return(
            <div className="w-full text-center ">
                 <h2 className='text-3xl'>Your Cart is Empty!</h2>
            </div>
        )
    }

    return (
        <>
            <div className="mx-4 h-auto">

                  <div className="max-w-5xl mx-auto py-4 ">
                        <div className="text-center mb-3">
                             <h1 className='text-3xl font-semibold'>My Cart</h1>
                        </div>
                          
                          {/* Cart Items */}
                          {cart.map((item)=>(
                             <div key={item.id} className="flex items-center border mb-4 rounded-lg p-4 shadow-xl/30">
                                 
                                 {/* product image */}
                                 <img src={item.image} className='w-24 h-24 object-contain flex-1  '/>

                                 {/* product details */}
                                  <div className="flex-1 space-y-2">
                                      <h2>{item.title}</h2>
                                      <p>Price: {<FormatPrice price={item.price}/>}</p>
                                      <p>Quantity: {item.quantity}</p>
                                  </div>

                                  {/* delete button */}
                                   <button  onClick={()=> removeFromCart(item.id)} className='bg-red-700 text-white px-2 py-1 rounded-lg cursor-pointer hover:bg-red-600'><i class="fa-solid fa-trash-can"></i></button>
                             </div>
                          ))}
                  </div>

            </div>
        </>
    )
}

export default Cart
