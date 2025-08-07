import { ArrowRight } from "lucide-react";

function Hero() {
    return (
      
        <header className="header1  ">
          <div className="flex">
            <div className="logo">
            <h3 className="txt--one" ><span className="text-red-700 mt-12">WELCOME FRESHEAT</span></h3>
            <h1 className="txt--twoo">TODAY SPECIAL FOOD</h1>
            <h1 className="txt--three">Limits Time Offer</h1>
             <button className="flex items-center gap-2 bg-red-700 hover:bg-pink-700 text-white font-semibold px-10 py-6 rounded shadow transition duration-300 text-lg btn1">
            <span className="font-semibold">ORDER NOW </span> 
            <span><ArrowRight size={18} />
            </span>
          </button>
          </div>
          <div className="flex items-center justify-between ml-20 p-20 ">
            <img src="..//images/ctaThumb1_1.png" alt="pizza" className=" h-80 img-pizza"/>
          </div>
          </div>
              </header>
    )
}

export default Hero;
