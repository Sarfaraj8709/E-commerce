import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <>
          <section className='flex justify-center translate-y-7'>
             <div className="bg-[#a67f8e] w-2/3 rounded-lg px-3 py-2 z-20 shadow-xl/20 ">

                  <div className="flex justify-between items-center space-x-2">
                     <div className="">
                         <h2>Ready to get started?</h2>
                         <h2>Talk to us today</h2>
                     </div>

                     <div className="">
                         <Link to='./contact'>
                            <button className='bg-amber-100 px-1.5 py-1 rounded-lg hover:opacity-80 cursor-pointer'>Get Started</button>
                         </Link>
                     </div>
                  </div>

             </div>
          </section>

          {/* sectio-below get started*/}
             <footer className=' text-white w-full '>
                  <div className="w-full bg-[#450920]/89 ">

                       <div className="flex justify-around items-center px-4 py-3 space-x-3 mt-5">
                           <div className="">
                               <h2 className='text-xl'>Sarfaraj Technicals</h2>
                               <p className='text-sm text-gray-300'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. </p>
                           </div>

                           {/*  */}
                           <div className="mt-4 gap-1.5 flex flex-col ">
                             <h2>Subscribe to get important update</h2>
                              <input 
                                type='email' 
                                placeholder='YOUR E-MAIL'
                                 className='bg-white text-black outline-none focus:ring-1 focus:ring-blue-500 rounded-md px-1'
                              />
                              <button className='bg-red-500 px-3 py-1 rounded-lg cursor-pointer hover:bg-red-400'>Subscribe</button>
                           </div>

                           {/* follow us */}
                           <div className="">
                               <h2>Follow Us</h2>
                                <div className="flex gap-1">
                                     <div className="w-7 h-7 rounded-full border-white border flex justify-center items-center">
                                         <i className="fa-brands fa-instagram"></i>
                                     </div>

                                     <div className="w-7 h-7 rounded-full border-white border flex justify-center items-center">
                                         <Link to='https://www.youtube.com/'> <i className="fa-brands fa-youtube"></i></Link>
                                     </div>

                                     <div className="w-7 h-7 rounded-full border-white border flex justify-center items-center">
                                         <Link to='https://github.com/'><i className="fa-brands fa-github"></i> </Link>
                                     </div>
                                </div>
                           </div>

                           {/* call us */}
                             <div className="">
                                <h2>Call Us</h2>
                                <a className='break-all sm:break-normal' href='tel:+1234567890,123'>+91 8709157812</a>
                             </div>

                       </div>
                  </div>

                  {/* footer bottom */}
                  
                   <div className="bg-[#450920]/89 py-3 px-3 w-full">
                     <hr className=' border-0 h-px  bg-white/40 shadow-xl'/>
                        <div className=" flex justify-center space-x-5 mt-2">
                            <p>@{new Date().getFullYear()} SarfarajTechnical. All Rights Reserved</p>
                            <p>Privacy Policy</p>
                        </div>
                   </div>
             </footer>
        </>
    )
}

export default Footer
