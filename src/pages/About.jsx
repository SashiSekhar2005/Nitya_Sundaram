import { Navlink } from '@/UI/Navilink'
import Newcard from '@/UI/Wobble'
import React from 'react'


const About = () => {
  return (
    <div className=''>
      <Navlink />
      <div className='flex h-300  '>
      <div className='p-30 italic' >
      <h1 className='text-8xl font-bold'>OUR </h1>
      <h1 className='text-8xl font-bold'>PHILOSPHY</h1>
    </div>
    <div className=' px-10 text-lg place-self-center h-200  w-3/6 mx-auto border-2  border-gray-300  py-10 shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] '>
      <p className='indent-8 font-semibold text-xl '>
      At NITYA SUNDARAM PRODUCTION, our philosophy is rooted in clarity, purpose, and long-term value. We believe technology should simplify complexity, empower businesses, and create meaningful impact. Every solution we build is guided by thoughtful strategy, clean execution, and a deep understanding of real-world needs. We focus on creating scalable, reliable systems that grow with our clients—delivering innovation that is practical, sustainable, and aligned with business goals.
      </p>
      </div>
    </div>
    <Newcard />
      </div>
  )
}

export default About