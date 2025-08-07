import React, { useState } from 'react';
import { ShoppingCart, Plus } from 'lucide-react';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Fast Food');
  const [cart, setCart] = useState([]);

  const categories = [
    { name: 'Fast Food', icon: '🍔' },
    { name: 'Drink & Juice', icon: '🥤' },
    { name: 'Chicken Pizza', icon: '🍕' },
    { name: 'Fresh Pasta', icon: '🍝' }
  ];

  const menuItems = [
    {
      id: 1,
      name: 'Chinese Pasta',
      description: "It's a testament to our",
      price: 15.99,
      image: './/images/menuThumb1_1.png',
      category: 'Fast Food'
    },
    {
      id: 2,
      name: 'Egg And Cucumber',
      description: "It's a testament to our",
      price: 65.99,
      image: './/images/menuThumb1_6.png',
      category: 'Fast Food'
    },
    {
      id: 3,
      name: 'Chicken Fried Rice',
      description: "It's a testament to our",
      price: 25.99,
      image: './/images/menuThumb1_2.png',
      category: 'Fast Food'
    },
    {
      id: 4,
      name: 'Chicken White Rice',
      description: "It's a testament to our",
      price: 135.99,
      image: './/images/menuThumb1_7.png',
      category: 'Fast Food'
    },
    {
      id: 5,
      name: 'Chicken Pizza',
      description: "It's a testament to our",
      price: 115.99,
      image: './/images/menuThumb1_3.png',
      category: 'Chicken Pizza'
    },
    {
      id: 6,
      name: 'Spatial Barger',
      description: "It's a testament to our",
      price: 95.99,
      image: './/images/menuThumb1_8.png',
      category: 'Fast Food'
    },
    {
      id: 7,
      name: 'Chicken Noodles',
      description: "It's a testament to our",
      price: 154.99,
      image: './/images/menuThumb1_4.png',
      category: 'Fast Food'
    },
    {
      id: 8,
      name: 'Vegetables Burger',
      description: "It's a testament to our",
      price: 75.99,
      image: './/images/menuThumb1_9.png',
      category: 'Fast Food'
    },
    {
      id: 9,
      name: 'Grilled Chicken',
      description: "It's a testament to our",
      price: 55.99,
      image: './/images/menuThumb1_5.png',
      category: 'Fast Food'
    },
    {
      id: 10,
      name: 'Brief Chicken',
      description: "It's a testament to our",
      price: 44.99,
      image: './/images/menuThumb1_10.png',
      category: 'Fast Food'
    }
  ];

  const filteredItems = menuItems.filter(item => 
    activeCategory === 'Fast Food' ? true : item.category === activeCategory
  );

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <div className="min-h-screen bg-[#f4f1ea] ">

      <div className="max-w-7xl mx-auto px-10 sm:px-6 lg:px-8 py-8 mt-16 ">
        {/* Menu Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8  border-b-2 ">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <span className="text-s mt-20"><img src="./images/hand-icon.svg"/></span>
              <span className="text-orange-500 font-bold text-s mt-20">FOOD MENU</span>
              <span className="text-s  mt-20"><img src="./images/hand-icon.svg"/></span>
            </div>
            
            <h1 className="text-4xl font-bold text-gray-900 mb-8">
              Fresheat Foods Menu
            </h1>
            
            {/* Category Navigation */}
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setActiveCategory(category.name)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 ${
                    activeCategory === category.name
                      ? 'bg-orange-100 border-2 border-orange-500 text-orange-600 shadow-md'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-2 border-transparent'
                  }`}
                >
                  <span className="text-xl">{category.icon}</span>
                  <span className="font-medium">{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="bg-white rounded-2xl shadow-lg p-20 relative overflow-hidden">
          {/* Background Decorative Elements */}
          <div className="absolute top-0 right-0 opacity-5">
            <div className="text-9xl text-gray-400 transform rotate-12">🍕</div>
          </div>
          <div className="absolute bottom-0 left-0 opacity-5">
            <div className="text-9xl text-gray-400 transform -rotate-12">🍔</div>
          </div>

          {/* Watermark Text */}
          <div className="absolute bottom-4 left-4 right-4 flex justify-between opacity-10">
            <span className="text-6xl font-bold text-gray-400">CHICKEN PIZZA</span>
            <span className="text-6xl font-bold text-gray-400">GRILLED CHICKEN</span>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredItems.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors group">
                {/* Food Image */}
                <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  < img src={item.image} alt='footItems' />
                </div>
                
                {/* Item Details */}
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-900 mb-1">{item.name}</h3>
                  <p className="text-gray-500 text-sm">{item.description}</p>
                </div>
                
                {/* Price */}
                <div className="flex items-center space-x-4">
                  <span className="text-xl font-bold text-gray-900">${item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-xl p-4 border-l-4 border-orange-500 z-50">
            <div className="flex items-center space-x-2 mb-2">
              <ShoppingCart className="w-5 h-5 text-orange-500" />
              <span className="font-semibold">Cart ({cart.length} items)</span>
            </div>
            <div className="text-sm text-gray-600">
              Total: ${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
            </div>
            <button className="w-full mt-2 bg-orange-500 text-white py-2 rounded font-medium hover:bg-orange-600 transition-colors">
              View Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
