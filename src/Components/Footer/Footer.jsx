import React from 'react'

export default function Footer() {
  return (
   <footer>
     <div className='main-footer bg-[#FBF8F2] dark:bg-[#242424] py-7'>
          <div className="container">
            <div className="row flex items-start justify-between text-center gap-5">
              <div className="lg:w-[32%] md:w-[48%] w-full p-2">
                  <h2 className='mb-3  text-main font-box dark:text-white'>
                    LOCATION
                  </h2>
                  <p  className='mb-3 text-main font-box dark:text-white'>2215 John Daniel Drive</p>
                  <p  className='mb-0 text-main font-box dark:text-white'>Clark, MO 65243</p>
              </div>
               <div className="lg:w-[32%] md:w-[48%] w-full p-2">
                  <h2 className='mb-3 text-main font-box dark:text-white'>
                    AROUND THE WEB
                  </h2>
                <ul className='list-unstyled  flex items-center justify-center gap-2 m-0'>
                  <li><i className="fa-brands  fa-facebook text-main font-box dark:text-white rounded-full  flex items-center justify-center text-center"></i></li>
                  <li><i className="fa-brands fa-twitter text-main font-box dark:text-white rounded-full  flex items-center justify-center text-center"></i></li>
                  <li><i className="fa-brands fa-linkedin text-main font-box dark:text-white rounded-full  flex items-center justify-center text-center"></i></li>
                  <li><i className="fa-solid fa-globe text-main font-box dark:text-white rounded-full  flex items-center justify-center text-center"></i></li>
                </ul>
              </div>
               <div className="lg:w-[32%] md:w-[48%] w-full p-2">
                  <h2 className='mb-3 text-main font-box dark:text-white'>
                    ABOUT FREELANCER
                  </h2>
                  <p  className='mb-3 text-main font-box dark:text-white'>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
              </div>
            </div>
          </div>
    </div>
   
   </footer>
  )
}
