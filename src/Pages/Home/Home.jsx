import React from 'react'
import Hero from '../Hero/Hero'
import About from '../About/About'
import BestSeller from '../BestSeller/BestSeller'

export default function Home() {
  return <>
 <div className="home min-h-screen dark:bg-[#121212]">
 <Hero/>
  <About/>
  <BestSeller/>
 </div>
  </>
  
}
