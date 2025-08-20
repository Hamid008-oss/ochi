import React from 'react'

function About() {
  return (
    <div className='w-full py-20 px-12 bg-[#CDEA68] rounded-tr-2xl rounded-tl-2xl text-black'>
        <h1 className='text-[4vw] leading-[4vw] font-["Neue_Montreal"] '>We craft category-defining presentations, brand identities, and digital experiences that drive funding, sales, and market leadership.</h1>
        <div className='flex gap-5 w-full border-t-[2px] pt-5 mt-10 border-[#a1b562]'>
            <div className='w-1/2'>
                <h1 className='text-[8vh] tracking-tighter'>How we can help:</h1>
                <button className='uppercase flex gap-10 items-center px-8 py-4 mt-4 bg-zinc-900 rounded-full text-white'>Read More
                    <div className='w-2 h-2 bg-zinc-100 rounded-full'></div>
                </button>
            </div>
            <div className='w-1/2 h-[80vh] bg-[#b0c859] rounded-xl flex items-center justify-center'>
                <img className='w-[50vw] h-[80vh] rounded-lg' src="img2.jpg" alt="My Img" />
            </div>
        </div>
    </div>
  )
}

export default About