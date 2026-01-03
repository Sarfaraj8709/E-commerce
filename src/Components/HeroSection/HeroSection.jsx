import React from 'react'

function HeroSection({myData ={}}) {

    const {name } = myData;

    return (
        <>
              <div className=" grid grid-cols-2 min-h-[80vh] mb-9">
                    {/* detail */}
                      <div className="static bg-purple-100/5 right-2">
                          {/* inner box */}
                          <div className="absolute left-19  bg-purple-100 w-64 h-33 lg:w-150 hidden lg:block md:block">
                                 
                          </div>
                          {/* design */}
                           <div className="relative  w-70 h-80 top-30 left-3 shadow-xl lg:w-140 items-center  ">
                               <div className=" absolute  bg-purple-500/35 w-full h-full flex-col justify-center px-4 rounded-md transparent opacity-90">
                                 <div className="mt-4">
                                     <h3 className='font-semibold'>WELCOME TO</h3>
                                     <h2 className='text-4xl font-semibold'>{name}</h2>
                                 </div>
                                <div className="mt-2">
                                 <p className='text-sm lg:text-[1em] text-[#5b5656]'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quae voluptate repudiandae perferendis natus quod atque accusamus consequuntur quaerat reprehenderit in quis quibusdam veniam qui, nihil a itaque ad. Minima, ex.</p>
                                </div>
                              <button className='bg-blue-500 font-semibold text-white px-3 rounded-full mt-5 cursor-pointer mb-2'>SHOP NOW</button>
                          </div>
                           </div>
                      </div>

                      {/* image */}
                      <div className=" w-full h-62.5  ">
                         <img src='https://images.unsplash.com/photo-1766233420115-f8e2eb42389c?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDd8fGZhbWlseSUyMHNob3BwaW5nfGVufDB8fDB8fHww' className='shadow-xl/30'/>
                      </div>
              </div>

        </>
    )
}

export default HeroSection
