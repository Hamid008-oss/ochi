import { motion, useAnimation } from 'framer-motion'
import React, { useState } from 'react'
import { Power4 } from 'gsap/all'
function Featured() {

    const cards = [useAnimation(), useAnimation()];

    const handleHover = (index) => {
        cards[index].start({y: "0"})
    }

    const handleHoverEnd = (index) => {
        cards[index].start({y: "100%"})
    }

  return (

    <div className='w-full py-20'>
        <div className='w-full px-20 border-b-[1px] border-zinc-700 pb-5'>
            <h1 className='text-[10vh] tracking-tight'>
                Featured projects
            </h1>
        </div>
        <div className='px-15'>
            <div className='cards w-full flex gap-10 mt-20'>
                <motion.div onHoverStart={()=>handleHover(0)} onHoverEnd={()=>handleHoverEnd(0)} className='relative cardContainer w-1/2 h-[80vh]'>
                    <h1 className='overflow-hidden flex text-[#CDEA68] absolute z-[9] text-6xl font-bold leading-none tracking-tighter left-full -translate-x-1/2 top-1/2 -translate-y-1/2'>
                        {"SALIENCELABS".split('').map((item,index)=><motion.span initial={{y: "100%"}} animate={cards[0]} transition={{ease: [0.22, 1, 0.36, 1,], delay: index*.03}} className='inline-block '>{item}</motion.span>)}
                    </h1>
                    <div className='card w-full h-full rounded-xl overflow-hidden'>
                        <img className='w-full h-full bg-cover' src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-1326x1101.png" alt="Img" />
                    </div>
                </motion.div>
                <motion.div onHoverStart={()=>handleHover(1)} onHoverEnd={()=>handleHoverEnd(1)} className='relative cardContainer w-1/2 h-[80vh]'>
                    <h1 className='overflow-hidden flex text-[#CDEA68] absolute z-[9] text-6xl font-bold leading-none tracking-tighter right-full translate-x-1/2 top-1/2 -translate-y-1/2'>
                        {"SOMA".split('').map((item,index)=><motion.span initial={{y: "100%"}} animate={cards[1]} transition={{ease: [0.22, 1, 0.36, 1,], delay: index*.05}} className='inline-block'>{item}</motion.span>)}
                    </h1>
                    <div className='card w-full h-full rounded-xl overflow-hidden'>
                        <img className='w-full h-full bg-cover' src="https://ochi.design/wp-content/uploads/2025/08/Soma_Website_0-1.png" alt="Img" />
                    </div>
                </motion.div>
            </div>
        </div>
    </div>
  )
}

export default Featured