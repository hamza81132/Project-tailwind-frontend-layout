// function Mainpage1() {
//     return (     
//             <section className="container mx-auto ">
//                <div className="title-area items-center" >
//                 <div className=""><img src="./images/hand-icon.svg"/>
//                 BEST FOOD
//                 <img src="./images/hand-icon.svg"/></div>
//                 <div>Popular Food Items</div>
//                </div>
//             </section>
//     )
// }

// export default Mainpage1

import React, { useState } from 'react';
import { ShoppingCart, Star, Clock, Flame, ArrowRight } from 'lucide-react';

export default function FoodDeliveryApp() {
  const [cart, setCart] = useState([]);

  const popularItems = [
    {
      id: 1,
      name: "Egg And Cucumber",
      restaurant: "The Registration Fee",
      price: 28.00,
      image: ".//images/item1_2.png",
      rating: 4.5
    },
    {
      id: 2,
      name: "Chicken Fried Rice",
      restaurant: "The Registration Fee",
      price: 100.99,
      image: ".//images/item1_3.png",
      rating: 4.8
    },
    {
      id: 3,
      name: "Chicken Leg Piece",
      restaurant: "The Registration Fee",
      price: 20.99,
      image: ".//images/item1_4.png",
      rating: 4.6
    },
    {
      id: 4,
      name: "Chicken Pizza",
      restaurant: "The Registration Fee",
      price: 26.99,
      image: ".//images/item1_1.png",
      rating: 4.7
    }
  ];

  const specialOffers = [
    {
      id: 1,
      title: "SPICY FRIED CHICKEN",
      subtitle: "ON THIS WEEK",
      discount: "50% OFF",
      description: "Limited Time Offer",
      image: ".//images/offerThumb1_1.png",
      bgColor: ".//images/timerBg.png"
    },
    {
      id: 2,
      title: "TODAY SPECIAL FOOD",
      subtitle: "WELCOME FRESHEAT",
      discount: "50% OFF",
      description: "Limited Time Offer",
      image: ".//images/offerThumb1_2.png",
      bgColor: ".//images/timerBg.png"
    },
    {
      id: 3,
      title: "CHICKEN ROLL",
      subtitle: "ON THIS WEEK",
      discount: "50% OFF",
      description: "Limited Time Offer",
      image: ".//images/offerThumb1_3.png",
      bgColor: ".//images/timerBg.png"
    }
  ];

  return (
    <div className="min-h-screen bg-[#f4f1ea]">


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Popular Food Items Section */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <span className="text-2xl mt-20"><img src="./images/hand-icon.svg"/></span>
              <span className="text-orange-500 font-bold text-2xl mt-20">BEST FOOD</span>
              <span className="text-2xl mt-20"><img src="./images/hand-icon.svg"/></span>
            </div>
            <h2 className="text-6xl font-bold text-gray-900 mt-5">Popular Food Items</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {popularItems.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
                <div className="relative p-6">
                  <div className="w-50 h-50 mx-auto mb-4 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300">
                    <img src={item.image} className='w-full h-full object-cover rounded-full'/>
                  </div>
                  
                  <div className="text-center">
                    <h3 className="font-bold text-2xl text-gray-900 mb-1">{item.name}</h3>
                    <p className="text-gray-500 text-xl mb-2">{item.restaurant}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-red-500 text-center ml-20" >${item.price}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Special Offers Section */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 py-3 ">
            {specialOffers.map((offer) => (
              <div key={offer.id}  style={{
                  backgroundImage: `url(${offer.bgColor})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}      className={`relative bg-gradient-to-br rounded-2xl p-6 text-white overflow-hidden group cursor-pointer hover:scale-105 transition-transform duration-300 flex row-w`}>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold">
                      {offer.discount}
                    </div>
                    <div className="text-4xl opacity-80">
                      <img src={offer.image} />
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-xl font-extrabold opacity-90 mb-1  text-red-500 ">{offer.subtitle}</p>
                    <h3 className="text-3xl font-bold leading-tight mb-2">{offer.title}</h3>
                    <p className="text-x opacity-80 flex items-center font-bold text-orange-400">
                      
                      {offer.description}
                    </p>
                  </div>
                    <button className="flex items-center gap-2 bg-red-700 hover:bg-pink-700 text-white font-semibold px-4 py-2 rounded shadow transition duration-300 text-lg btn2">
            <span className="font-semibold">ORDER NOW </span> 
            <span><ArrowRight size={18} />
            </span>
          </button>
                </div>
                
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -translate-y-16 translate-x-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-5 rounded-full translate-y-12 -translate-x-12"></div>
              </div>
            ))}
          </div>
        </section>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-xl p-4 border-l-4 border-orange-500">
            <div className="flex items-center space-x-2 mb-2">
              <ShoppingCart className="w-5 h-5 text-orange-500" />
              <span className="font-semibold">Cart ({cart.length} items)</span>
            </div>
            <div className="text-sm text-gray-600">
              Total: ${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}