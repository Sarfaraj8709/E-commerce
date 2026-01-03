import React from 'react'
import { useProductContext } from '../../Context/ProductContext/ProductContext'
import {Link, NavLink} from 'react-router-dom'
import FormatPrice from '../../Helper/FormatPrice'

function FeatureProduct() {
    const {isLoading, featureProducts} = useProductContext()

    if(isLoading) {
        return <div className="">...Loading</div>
    }
       console.log(featureProducts);
    return (
        <>
          <div className=" w-full bg-[#ccc] mb-4 rounded-lg py-4 px-2 ">

               <div className="text-center">
                    <div className="">
                         <h3 className='text-blue-600'>CHECK NOW!</h3>
                         <h2 className='text-2xl'>OUR FEATURE SERVICES</h2>
                    </div>
                    {/* images */}
                    
                    <div className=" flex justify-around items-center flex-wrap space-x-2 mt-2 bg-gray-500 rounded-lg py-2 shadow-xl/40">
                          
                          {featureProducts.map((item)=>(
                             
                             <NavLink to={`/singleproduct/${item.id}`} className=" w-24 focus:bg-[#ccc] focus:ring-2  hover:bg-[#ccc] px-3 py-2 rounded-lg" key={item.id}>
                                <img src={item.image} alt={item.title}></img>
                                 <div className="">
                                     <h1 className='text-[0.8em]'>{item.title}</h1>
                                     {/* start rating */}
                                        <div className="" >
                                            {[...Array(5)].map((_, index)=>(
                                                 <i key={index} className={`fa-solid fa-star text-[0.6em] ${index < Math.floor(item.rating.rate) ? "text-orange-400": "text-gray-300"}`}></i>
                                            ))}
                                        </div>

                                     <span>{item.rating.rate}</span>
                                     <p className='font-semibold'>{<FormatPrice price={item.price}/>}</p>
                                 </div>
                             </NavLink>
                        ))}

                    </div>
                    
               </div>

          </div>
          
        </>
    )
}

export default FeatureProduct
