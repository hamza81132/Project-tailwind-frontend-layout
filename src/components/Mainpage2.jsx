import React, { useState } from 'react';
import { ArrowRight, Heart, ShoppingCart, Star } from 'lucide-react';


export default function Mainpage2() {
  const [favorites, setFavorites] = useState([]);

  const bestSellingDishes = [
    {
      id: 1,
      name: "Chicken Fried Rice",
      restaurant: "The Registration Fee",
      price: 100.99,
      image: ".//images/dishes1_1.png",
    },
    {
      id: 2,
      name: "Chinese Pasta",
      restaurant: "The Registration Fee",
      price: 19.99,
      image: ".//images/dishes1_2.png",
    },
    {
      id: 3,
      name: "Pizza",
      restaurant: "The Registration Fee",
      price: 25.99,
      image: ".//images/item1_1.png",
    },
    {
      id: 4,
      name: "Chicken Noodles",
      restaurant: "The Registration Fee",
      price: 39.00,
      image: ".//images/dishes1_4.png",
    },
    {
      id: 5,
      name: "Grilled Chicken",
      restaurant: "The Registration Fee",
      price: 29.99,
      image: ".//images/dishes1_5.png",
    }
  ];

  const toggleFavorite = (itemId) => {
    setFavorites(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  return (
    <div className="min-h-screen bg-[#f4f1ea]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* About Us Section */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg pt-20 pr-10 pl-10 pb-20 text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <span className="text-2xl mt-20"><img src="./images/hand-icon.svg"/></span>
              <span className="text-orange-500 font-bold text-2xl mt-20">ABOUT US</span>
              <span className="text-2xl mt-20"><img src="./images/hand-icon.svg"/></span>
            </div>
            
            <h2 className="text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
              Variety Of Flavours From<br />
              American Cuisine
            </h2>
            
            <p className="text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed text-xl">
              It is a long established fact that a reader will be distracted the readable content 
              of a page when looking at layout the point established fact that
            </p>
            
                  <button className="flex items-center gap-2 bg-red-700 hover:bg-pink-700 text-white font-semibold px-4 py-2 rounded shadow transition duration-300 text-lg btn3">
            <span className="font-semibold">ORDER NOW </span> 
            <span><ArrowRight size={18} />
            </span>
          </button>
          </div>
        </section>

        {/* Best Selling Dishes Section */}
        <section>
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-2 mb-4">
             <span className="text-s mt-20"><img src="./images/hand-icon.svg"/></span>
              <span className="text-orange-500 font-bold text-s mt-20">POPULAR DISHES</span>
              <span className="text-s  mt-20"><img src="./images/hand-icon.svg"/></span>
            </div>
            <h2 className="text-5xl font-extrabold text-gray-900">Best Selling Dishes</h2>
          </div>

          {/* Dishes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {bestSellingDishes.map((dish) => (
              <div key={dish.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group relative overflow-hidden">
                {/* Heart Icon */}
                <button 
                  onClick={() => toggleFavorite(dish.id)}
                  className="absolute top-4 right-4 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all"
                >
                  <Heart 
                    size={16} 
                    className={`${favorites.includes(dish.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'} transition-colors`}
                  />
                </button>

                <div className="p-6">
                  {/* Food Image */}
                  <div className="w-30 h-30 mx-auto mb-4 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300">
                   <img  src={dish.image}/>
                  </div>
                  
                  <div className="text-center">
                    <h3 className="font-bold text-xl text-gray-900 mb-1">{dish.name}</h3>
                    <p className="text-gray-500 text-s mb-2">{dish.restaurant}</p>
                    
                    <div className="flex items-center justify-center space-x-1 mb-4">
                      
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-red-500 ml-20 pl-10">${dish.price}</span>
                      
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center">
            <button className="bg-red-600 text-white px-8 py-3 rounded font-bold hover:bg-red-700 transition-colors flex items-center space-x-2 mx-auto">
              <span>VIEW ALL ITEM</span>
               <span className="bg-white p-1 rounded font-semibold">
                          <svg
                            className="w-4 h-4 text-sky-500"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10.293 15.707a1 1 0 010-1.414L13.586 11H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 111.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </span>
            </button>
          </div>
        </section>

        {/* Favorites Summary */}
        {favorites.length > 0 && (
          <div className="fixed bottom-4 left-4 bg-white rounded-lg shadow-xl p-4 border-l-4 border-red-500">
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-red-500 fill-red-500" />
              <span className="font-semibold text-sm">{favorites.length} Favorites</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

