import React from 'react'
import { useProductContext } from '../../Context/ProductContext/ProductContext'
import { Link } from 'react-router-dom';
import FormatPrice from '../../Helper/FormatPrice';

function Products() {

    const {products, isLoading} = useProductContext();

    if(isLoading){
        return <h1 className='text-2xl'>Loading...</h1>
    }

    const categories = [...new Set(products.map((item)=> item.category))]

    return (
        <>
           <div className="px-4 py-3">
                
                {categories.map((category)=>(
                    <div key={category} className="mb-4">
                          <h2 className='text-3xl capitalize'>{category}</h2>

                       {/*products of the category */}
                       <div className="flex lg:flex-row flex-col  gap-4 mt-4 ">
                           {products.filter(item => item.category === category).map(product => (
                            <Link to={`/singleproduct/${product.id}`} className='bg-gray-300 px-3 py-2 rounded-lg space-y-4 shadow-xl/50 lg:shadow-xl/40 hover:scale-105 transition'>
                               <img src={product.image} className='h-32 w-full object-contain'/>
                               <p>{product.title}</p>
                                
                                {/* rating */}
                                 <div className="space-x-2">
                                      {[...Array(5)].map((_,index)=>(
                                        <i key={index} className={`fa-solid fa-star text-[0.8em] ${index < Math.floor(product.rating.rate) ? 'text-orange-400': 'bg-gray'}`}></i>
                                      ))}
                                     <span>{product.rating.rate}</span>
                                 </div>

                                 {/* mrp */}
                                  <div className="">
                                     <p>MRP: {<FormatPrice price={product.price}/>}</p>
                                  </div>

                            </Link>
                           ))}
                       </div>
                       
                    

                    </div>
                     
                ))}

           </div>
        </>
    )
}

export default Products
