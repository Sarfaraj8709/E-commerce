import React from 'react'

function Contact() {
    return (
        <>
          <div className="mb-7">
              {/* <h2 className='text-4xl'>Contact Page</h2> */}
              <div className="">
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d22919.433384527478!2d86.74433787230548!3d23.723483900276328!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f6e7d18f1853b5%3A0x79dc62ffeefdc6c8!2sNAJIR%20FURNITURE!5e0!3m2!1sen!2sin!4v1767175228591!5m2!1sen!2sin" width="100%" height="100%" style={{border:0}} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
              </div>
             {/* write part */}
                 <div className=" bg-purple-100 px-4 flex justify-center items-center py-3 ">
                       <div className="bg-purple-300 lg:w-lvh w-auto px-3 py-2 rounded-lg shadow-xl/40">
                            <form action="https://formspree.io/f/xwvpepkw" method="post">
                                <label>Username</label>
                                <input 
                                  type='text'
                                   id='username'
                                   name='Username'
                                   placeholder='username'
                                   className='bg-white w-full outline-none focus:ring-2 focus:ring-blue-500 px-2  py-1.5 rounded-md mb-2'
                                />
                                <label htmlFor="email">Your Email</label>
                                <input  name="Email" id="email" type="email" placeholder='Enter your email'
                                  className='bg-white w-full outline-none focus:ring-2 focus:ring-blue-500 px-2  py-1.5 rounded-md mb-2'
                                />
                                <textarea 
                                   name='Message'
                                   cols='30'
                                   rows='10'
                                   autoComplete='off'
                                   placeholder='Enter your message'
                                   className='bg-white w-full mt-2 mb-1.5 outline-none focus:ring-2 focus:ring-blue-500 px-2 py-1 rounded-md'
                                />
                                  <div className="w-full flex justify-center">
                                     <button type="submit" className='bg-[#2a2a2a] text-white py-1.5 px-2 rounded-full hover:bg-gray-500 cursor-pointer'>Submit</button>
                                  </div>
                               </form>
                       </div>
                 </div>
          </div>
        </>
    )
}

export default Contact
