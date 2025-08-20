import { motion } from 'framer-motion'
import React from 'react'

function Marquee() {

  return (
    <div data-scroll data-scroll-section data-scroll-speed=".1" className='w-full py-15 rounded-tl-2xl rounded-tr-2xl bg-[#004D43]'>
      <div className=' text border-t-2 border-b-2 border-zinc-300 flex whitespace-nowrap overflow-hidden'>
        <motion.h1 initial={{ x: 0 }} animate={{ x: "-100%" }} transition={{ ease: "linear", repeat: Infinity, duration: 10 }} className='text-[15vw] leading-none font-bold uppercase mb-2 tracking-tighter pr-10 '>we are ochi</motion.h1>
        <motion.h1 initial={{ x: 0 }} animate={{ x: "-100%" }} transition={{ ease: "linear", repeat: Infinity, duration: 10 }} className='text-[15vw] leading-none font-bold uppercase mb-2 tracking-tighter pr-10 '>we are ochi</motion.h1>
        <motion.h1 initial={{ x: 0 }} animate={{ x: "-100%" }} transition={{ ease: "linear", repeat: Infinity, duration: 10 }} className='text-[15vw] leading-none font-bold uppercase mb-2 tracking-tighter pr-10 '>we are ochi</motion.h1>
      </div>
    </div>
  )
}

export default Marquee