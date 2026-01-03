import React from 'react'

function Trusted() {
    return (
        <>
           <div className=" w-full bg-[#ccc] mt-4 text-center items-center py-2 mb-5 rounded-lg shadow-md">
               <h2 className='text-2xl '>Trusted by 1000+ companies</h2>
                <div className="flex justify-center px-3">
                    <div className="w-30">
                        <img
                          src="https://raw.githubusercontent.com/solodev/infinite-logo-carousel/master/images/image2.png"
                          alt="trusted-brands"
                          className='w-full object-cover'
                        />
                    </div>
                        
                      <div className="w-25">
                           <img src='https://raw.githubusercontent.com/solodev/infinite-logo-carousel/master/images/image3.png'
                             className='w-full object-cover'
                           />
                      </div>

                      <div className="w-30">
                          <img src='https://raw.githubusercontent.com/solodev/infinite-logo-carousel/master/images/image4.png' className='w-full object-cover'/>
                      </div>

                      <div className="w-30">
                         <img src='https://raw.githubusercontent.com/solodev/infinite-logo-carousel/master/images/image6.png' className='w-full object-cover'/>
                      </div>

                      <div className="w-30">
                          <img src='https://raw.githubusercontent.com/solodev/infinite-logo-carousel/master/images/image8.png' className='w-full object-cover'/>
                      </div>
                </div>
           </div>
        </>
    )
}

export default Trusted
