import React from "react";

function Cards() {
    return (
        <div className="w-full h-screen flex gap-10 items-center px-14 ">
            <div className="cardContainer w-1/2 h-[60vh]">
                <div className="relative justify-center flex items-center card w-full h-full bg-[#004D43] rounded-xl">
                    <img className="w-28" src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
                    <button className="text-[#CDEA68] absolute px-2 py-2 border-1 rounded-full bottom-10 left-10">&copy;2019-2025</button>
                </div>
            </div>
            <div className="cardContainer w-1/2 flex gap-5 h-[60vh]">
                <div className="relative justify-center flex items-center card w-1/2 h-full bg-[#800000] mr-3 rounded-xl">
                    <img className="w-28" src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="" />
                    <button className="absolute px-2 py-1 border-1 rounded-full bottom-10 left-4">RATING 5.0 ON CLUTCH</button>
                </div>

                <div className="relative justify-center flex items-center card w-1/2 h-full bg-[#002147] rounded-xl">
                    <img className="w-28" src="	https://ochi.design/wp-content/uploads/2022/04/logo003.png" alt="" />
                    <button className="absolute px-2 py-1 border-1 rounded-full bottom-10 left-3">BUSINESS BOOTCAMP ALUMNI</button>
                </div>
            </div>
        </div>
    );
}

export default Cards;
