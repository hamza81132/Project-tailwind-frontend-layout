import React from "react";

const NewsCard = ({ image, date, title, description }) => (
  <div className="bg-white rounded-xl overflow-hidden shadow-md">
    <img src={image} alt={title} className="w-full h-56 object-cover" />
    <div className="p-4">
      <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
        <div className="bg-red-600 text-white px-4 py-1 rounded font-bold text-center">
          <div className="text-lg font-bold">{date.day}</div>
          <div className="text-xs">{date.month}</div>
        </div>
        <span>By Admin</span>
        <span>•</span>
        <span>{description}</span>
      </div>
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
      <a href="#" className="text-sm text-gray-500 hover:text-pink-600">Read More ↗</a>
    </div>
  </div>
);

export default function LatestFoodNews() {
  const newsData = [
    {
      image: "..//images/blogThumb1_3.jpg",
      date: { day: "25", month: "Dec" },
      title: "Quick Cravings Unraveling Fast Food Delights",
      description: "Readers",
    },
    {
      image: "..//images/blogThumb1_1.jpg",
      date: { day: "15", month: "Dec" },
      title: "Fast Food Frenzy A Taste Of Convenience",
      description: "Needles",
    },
    {
      image: "..//images/blogThumb1_2.jpg",
      date: { day: "17", month: "Dec" },
      title: "Benefits Of Health And Safety Measures",
      description: "Choices",
    },
  ];

   return (
    <section className="py-12 bg-[#f4f1ea]">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center space-x-4">
          <span className="text-2xl mt-20">
            <img src="./images/hand-icon.svg" alt="hand icon" />
          </span>
          <span className="text-orange-500 font-bold text-2xl mt-20">Latest News</span>
          <span className="text-2xl mt-20">
            <img src="./images/hand-icon.svg" alt="hand icon" />
          </span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 my-4">
          Our Latest Foods News
        </h2>
        <div className="grid md:grid-cols-3 gap-8 mt-10">
          {newsData.map((item, index) => (
            <NewsCard key={index} {...item} />
          ))}
        </div>
         <div class="food-gallery items-center">
    <img src="..//images/galleryThumb1_1.jpg" className="food-image" alt="Food 1" />
    <img src="..//images/galleryThumb1_2.jpg" className="food-image" alt="Food 2" />
    <img src="..//images/galleryThumb1_4.jpg" className="food-image" alt="Food 3" />
    <img src="..//images/galleryThumb1_4.jpg" className="food-image" alt="Food 4" />
    <img src="..//images/galleryThumb1_4.jpg" className="food-image" alt="Food 5" />
         </div>
      </div>
    </section>
  );
}


