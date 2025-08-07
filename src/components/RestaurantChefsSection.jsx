

import React from 'react';
import { FaShareAlt } from 'react-icons/fa';

const chefs = [
  {
    name: 'Ralph Edwards',
    role: 'Chef Lead',
    image: '..//images/chefeThumb1_1.png',
    borderColor: 'border-red-500',
  },
  {
    name: 'Leslie Alexander',
    role: 'Chef Assistant',
    image: '/images/chefeThumb1_2.png',
    borderColor: 'border-orange-500',
  },
  {
    name: 'Ronald Richards',
    role: 'Chef Assistant',
    image: '/images/chefeThumb1_3.png',
    borderColor: 'border-red-500',
  },
];

const RestuarantchefsSection = () => {
  return (
    <div className="bg-[#f4f1ea] py-20 px-4 text-center">
      {/* Header */}
      <div className="mb-12">
        <p className="text-orange-500 text-sm font-semibold flex items-center justify-center gap-2">
         <span className="text-s mt-20"><img src="./images/hand-icon.svg"/></span> <span className="text-orange-500 font-bold text-s mt-20">OUR CHEF</span><span className="text-s mt-20"><img src="./images/hand-icon.svg"/></span>
        </p>
        <h2 className="text-4xl font-bold mt-2 text-gray-900">Meet Our Expert Chefe</h2>
      </div>

      {/* Cards */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 max-w-6xl mx-auto px-6 ">
        {chefs.map((chef, index) => (
          <div key={index} className="bg-white rounded-3xl shadow-lg overflow-hidden w-80 h-110 relative">
            {/* Top half with image and curved border */}
            <div className="chef-image">
              <img
                src={chef.image}
                alt={chef.name}
                className={`w-full h-80 object-cover rounded-b-[100px] border-b-8 ${chef.borderColor} `}
              />
              <div className="absolute bottom-[-20px] left-1/2 transform -translate-x-1/2 bg-orange-500 p-2 rounded-full shadow-lg">
                <FaShareAlt className="text-white text-lg" />
              </div>
            </div>

            {/* Text content */}
            <div className="pt-10 pb-6">
              <h3 className="text-xl font-semibold text-gray-900">{chef.name}</h3>
              <p className="text-sm text-orange-600 mt-1">{chef.role}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Logos */}
      <div className="mt-20 flex flex-wrap justify-center items-center gap-12 opacity-60">
        <img src="/images/clientLogo1_1.png" alt="logo1" className="h-22" />
        <img src="/images/clientLogo1_2.png" alt="logo2" className="h-22" />
        <img src="/images/clientLogo1_3.png" alt="logo3" className="h-22" />
        <img src="/images/clientLogo1_4.png" alt="logo4" className="h-22" />
        <img src="/images/clientLogo1_5.png" alt="logo5" className="h-22" />
        <img src="/images/clientLogo1_6.png" alt="logo6" className="h-22" />
      </div>
    </div>
  );
};

export default RestuarantchefsSection;
