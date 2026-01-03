import React from 'react'
import { Link } from 'react-router-dom'

function ErrorPage() {
    return (
        <>
           <div className="">
               <div className="  ">
                   {/* image */}
                    <div className="w-full relative h-screen">
                       <img src='https://images.unsplash.com/photo-1538370965046-79c0d6907d47?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8c3BhY2UlMjBzdGFyc3xlbnwwfHwwfHx8MA%3D%3D'
                        className='w-full h-full object-cover'
                        />

                        {/* white overlay */}
                          <div className="absolute inset-0 bg-white flex justify-center items-center">
                             <div className="text-center">
                                 <h1 className='text-9xl font-extrabold text-transparent bg-clip-text'
                                   style={{backgroundImage:"URL('https://images.unsplash.com/photo-1538370965046-79c0d6907d47?w=1600&auto=format&fit=crop&q=60')", backgroundSize:'cover', backgroundPosition:'center'}}
                                 >Oops!</h1>
                                 <p className='mt-5 text-3xl'>404 - Page not found</p>
                                 <Link to='/'>
                                      <button className='mt-3 bg-blue-600 text-white px-2 py-1 rounded-lg hover:bg-blue-700'>GO TO HOMEPAGE</button>
                                 </Link>
                             </div>
                          </div>

                    </div>
               </div>
           </div>
        </>
    )
}

export default ErrorPage
