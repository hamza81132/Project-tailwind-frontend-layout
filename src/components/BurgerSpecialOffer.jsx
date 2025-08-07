
import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

export default function BurgerSpecialOffer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 169,
    hours: 0,
    minutes: 23,
    seconds: 25,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[url('..//images/timerBg.png')] py-16 px-6 md:px-20 flex flex-col md:flex-row items-center justify-center gap-60">
      {/* Burger Image */}
      <div className="bg-orange-500 rounded-[100px] p-6 md:p-10">
        <img
          src="../images/timerThumb1_1.png"
          alt="Burger"
          className="w-[280px] md:w-[360px]"
        />
      </div>

      {/* Offer Box */}
      <div className="bg-[#55555542] text-white p-10 rounded-xl shadow-lg w-full md:max-w-md px-12">
        <p className="text-orange-500 font-semibold text-l text-center mb-3">
          🍔 SPECIAL OFFER 🍔
        </p>
        <h2 className="text-center text-2xl md:text-3xl font-bold mb-6">
          Get 30% Discount Every Item
        </h2>

        {/* Timer */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="text-center">
            <div className="bg-orange-500 text-white text-xl font-bold py-3 rounded-lg">
              {timeLeft.days.toString().padStart(3, '0')}
            </div>
            <p className="text-orange-400 text-xs mt-1">DAYS</p>
          </div>
          <div className="text-center">
            <div className="bg-orange-500 text-white text-xl font-bold py-3 rounded-lg">
              {timeLeft.hours.toString().padStart(2, '0')}
            </div>
            <p className="text-orange-400 text-xs mt-1">HRS</p>
          </div>
          <div className="text-center">
            <div className="bg-orange-500 text-white text-xl font-bold py-3 rounded-lg">
              {timeLeft.minutes.toString().padStart(2, '0')}
            </div>
            <p className="text-orange-400 text-xs mt-1">MINS</p>
          </div>
          <div className="text-center">
            <div className="bg-orange-500 text-white text-xl font-bold py-3 rounded-lg">
              {timeLeft.seconds.toString().padStart(2, '0')}
            </div>
            <p className="text-orange-400 text-xs mt-1">SECS</p>
          </div>
        </div>

        {/* Order Button */}
        <div className="text-center">
          <button className="bg-red-700 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold flex items-center justify-center space-x-2 mx-auto">
            <span>ORDER NOW</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
