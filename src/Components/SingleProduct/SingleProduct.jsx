import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useProductContext } from '../../Context/ProductContext/ProductContext';
import FormatPrice from '../../Helper/FormatPrice';
import { useCartContext } from '../../Context/ProductContext/CartContext/CartContext';
import { Navigate, useNavigate } from 'react-router-dom';

function SingleProduct() {

    const [counter, setCounter] = useState(1);

    const navigate = useNavigate();

    const {id} = useParams();
    const {products} = useProductContext();

    const product = products.find((item)=> item.id === Number(id));

    const {addToCart} = useCartContext()

    if(!product){
        return <h2>Product Not Found</h2>
    }

    return (
        <>
           <div className="px-4 py-3 max-w-6xl mx-auto">
               {/* main container */}
                 <div className="rounded-lg shadow-lg p-6">
                      <div className="flex flex-col lg:flex-row justify-around  gap-8">
                            {/* detail start */}
                               <div className="flex  justify-center bg-gray-400 py-2 rounded-lg shadow-xl/30 hover:scale-x-105 transition">
                                    <img src={product.image} className='w-72 h-72 object-contain hover:scale-105 transition '/>
                              </div>
                      
                              <div className=" flex-1 space-y-4">
                                 <h1 className='text-3xl'>{product.category}</h1>
                                 <p className='text-xl'>{product.title}</p>
                          
                                 <div className="space-x-1">
                                     {[...Array(5)].map((_,index)=>(
                                        <i key={index} className={`fa-solid fa-star text-[0.6em] ${index < Math.floor(product.rating.rate) ? "text-orange-400": "text-gray-300"}`}></i>
                                      ))}
                                    <span className='ml-1'>{product.rating.rate}</span>
                                 </div>
                                 {/* mrp */}
                                   <p>MRP: {<FormatPrice price={product.price}/>}</p>

                                 {/* discription */}

                                  <div className="">
                                     <p className='text-[0.9em]'>{product.description}</p>
                                  </div>

                                    {/* add to cart */}
                                     <div className="space-x-4 ">
                                         <button onClick={()=>counter && setCounter(pre=> pre-1)} className='bg-gray-400 px-2 py-1 rounded-lg font-semibold'>-</button>
                                         <span>{counter}</span>
                                         <button onClick={()=> setCounter(pre =>pre+1)} className='bg-gray-400 px-2 py-1 rounded-lg font-semibold'>+</button>
                                     </div>
                                    
                                         <button  onClick={() => {addToCart(product,counter); navigate('/cart');}} className='bg-blue-600 text-white px-2 py-1 rounded-md hover:bg-blue-700 cursor-pointer'>ADD TO CART</button>

                                    
                                    {/* detail end */}

                              </div>
                       
                    </div>

                </div> 

           </div>
        </>
    )
}

export default SingleProduct
