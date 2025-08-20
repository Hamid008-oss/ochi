import { motion } from "framer-motion";
import React from "react";
import { FaArrowUpLong } from "react-icons/fa6";
function LandingPage() {
    return (
        <div data-scroll data-scroll-section data-scroll-speed=".1" className="w-full h-screen bg-zinc-900 pt-2">
            <div className="textstructure mt-52 px-20">
                {["We Create", "Eye Opening", "Presentations"].map((item, index) => {
                    return (
                        <div className="masker ">
                            <div className="w-fit flex overflow-hidden">
                                {index === 1 && (
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: "9vw" }}
                                        transition={{ ease: [0.76, 0, 0.24, 1], duration: 2 }}
                                        className="mr-[0.5vw] w-[9vw] rounded-md h-[5vw] bg-[#004D43] relative top-[1vw]"
                                    ></motion.div>
                                )}
                                <h1 className="uppercase text-[7vw] leading-[6vw] tracking-tighter font-medium">
                                    {item}
                                </h1>
                            </div>
                        </div>
                    );
                })}
            </div>
            <div className="border-t-[1px] border-zinc-800 mt-14 flex justify-between items-center py-5 px-20">
                {[
                    "For public and private companies",
                    "From the first pitch to IPO",
                ].map((item, index) => (
                    <p className="text-md font-light tracking-tight leading-none">
                        {" "}
                        {item}
                    </p>
                ))}
                <div className="start flex items-center gap-5">
                    <div className="px-5 py-2 border-[1px] border-zinc-400 font-light text-sm uppercase rounded-full">
                        start the project
                    </div>
                    <div className="w-10 h-8 flex items-center justify-center rounded-full border-[1px] border-zinc-400">
                        <span className="rotate-[45deg]">
                            <FaArrowUpLong />
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LandingPage;
