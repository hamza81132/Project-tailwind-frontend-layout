import React from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";

export default function Testimonial() {
  return (
    <div className="relative w-full min-h-screen bg-black text-white font-sans">
      {/* Background Image with Chef */}
      <div className="absolute inset-0">
        <img
          src="..//images/testimonialThumb1_1.png" // replace with your actual image path
          alt="Chef cooking pizza"
          className="w-full h-full object-contain"
        />
        <div className="absolute inset-0 bg-black opacity-60"></div>
      </div>

      {/* Content Section */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Play Video Circle */}
        <div className="relative">
          <div className="w-24 h-24 border border-white rounded-full flex items-center justify-center text-xs text-white font-bold uppercase tracking-widest">
            Play Video
          </div>
        </div>

        {/* Testimonial Box */}
        <div className="bg-white text-black rounded-lg shadow-lg p-6 max-w-lg relative mt-60">
          {/* Quote icon */}
          <div className="absolute top-4 right-4 text-orange-500 text-6xl font-bold">&#8221;</div>

          {/* Client Info */}
          <div className="flex items-center mb-4 ">
            <img
              src="..//images/testimonialProfile1_1.png"
              alt="Client"
              className="w-16 h-16 rounded-full mr-4"
            />
            <div>
              <h4 className="text-md font-bold">Albert Flores</h4>
              <p className="text-l text-gray-600">Web Designer</p>
              {/* Star Ratings */}
              <div className="flex text-yellow-400 mt-1 h-6">
                {Array(4).fill(0).map((_, i) => (
                  <span key={i}>&#9733;</span>
                ))}
                <span className="text-gray-300">&#9733;</span>
              </div>
            </div>
          </div>

          <p className="text-xl text-gray-700">
            Penatibus magnis dis point parturient montes nascetur ridiculus mus
            Ut id lorem ac enim the vestibulum blandit nec sit amet felis. Fusce
            quis diam odio Cras mattis mi quis tincidunt
          </p>
        </div>
      </div>

      {/* Arrows */}
      <div className="absolute bottom-10 left-1/2 top-1/2 transform -translate-x-1/2 flex space-x-4 gap-1">
        <button className=" h-12 w-12 border border-red-500 rounded-full flex items-center justify-center">
          <ArrowLeft className="text-red-500" size={15} />
        </button>
        <button className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
          <ArrowRight className="text-white" size={15} />
        </button>
      </div>

      {/* Bottom Text */}
      <div className="absolute bottom-0 left-0 w-full px-10 py-8 flex text-6xl font-bold">
        <span className="text-white opacity-10">CHICKEN PIZZA</span>
        <span className="ml-6 text-red-600 ">GRILLED CHICKEN</span>
      </div>
    </div>
  );
}
