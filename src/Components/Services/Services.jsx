import React from 'react'

function Services() {
    return (
        <>
           <div className="flex justify-around space-x-2 ">
                 {/* truck delivery */}
                  <div className=" w-40 bg-[#ccc] py-5 ml-3 rounded-md lg:w-90 shadow-md">
                      <div className=" flex flex-col items-center w-full ">
                         <button className='bg-white px-2 py-2 rounded-full'><i className="fa-solid fa-truck"></i></button>
                         <p className='mt-3'>Super Fast and Free</p>
                     </div>
                  </div>
                    {/* middle */}
                  <div className="flex-col  ">
                       <div className="mb-2 bg-[#ccc] px-3 py-2 rounded-md lg:w-70 shadow-md">
                            <div className=" flex justify-center items-center w-full gap-2 ">
                                <button className='bg-white px-1 py-1 rounded-full'><i class="fa-solid fa-shield-halved"></i></button>
                               <p className='mt-3'>Non-contact Shipping</p>
                           </div>
                       </div>

                       <div className=" bg-[#ccc] rounded-md py-2 w-full lg:w-70 shadow-md">
                           <div className=" flex justify-center items-center w-full gap-2">
                              <button className='bg-white px-1 py-1 rounded-full'><i class="fa-solid fa-hand-holding-dollar"></i></button>
                              <p className='mt-3'>Money-back Guranteed</p>
                           </div>
                       </div>
                 </div>
                  {/* left */}
                  <div className=" w-40 bg-[#ccc] px-4 py-5 ml-3 rounded-md lg:w-90 shadow-md">
                      <div className=" flex flex-col items-center w-full ">
                         <button className='bg-white px-2 py-2 rounded-full'><i class="fa-solid fa-landmark"></i></button>
                         <p className='mt-3'>Super Secure Payment System</p>
                     </div>
                  </div>
           </div>
        </>
    )
}

export default Services
