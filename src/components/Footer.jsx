import React from "react";


const Footer = () => (
  <footer className="bg-[#0b1320] text-white text-xl pt-10">
    <div className="bg-orange-500 max-w-7xl mx-auto rounded-xl p-10 mb-10 text-white grid md:grid-cols-3 gap-6 text-center">
      <div>
        <p className="font-extrabold">Address</p>
        <p className="mt-2">4648 Rocky Road<br/>Philadelphia</p>
      </div>
      <div>
        <p className="font-extrabold">Send Email</p>
        <p className="mt-2">info@exmple.com</p>
      </div>
      <div>
        <p className="font-bold">Call Emergency</p>
        <p className="mt-2">+88 0123 654 99</p>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-1 grid md:grid-cols-5 gap-8 pb-10">
      <div>
        {/* <h2 className="font-bold text-lg mb-4">FRESHEAT</h2> */}
        <img src="..//images/logoWhite.svg" className="mb-4"/>
        <p className="mb-4 text-gray-400">
          Phasellus ultricies aliquam volutpat ullamcorper laoreet neque, a lacinia curabitur lacinia mollis
        </p>
        <div className="flex space-x-3">
          <a href="#" className="bg-[#0f1a2b] p-2 rounded"><i className="fab fa-facebook-f" /></a>
          <a href="#" className="bg-[#0f1a2b] p-2 rounded"><i className="fab fa-twitter" /></a>
          <a href="#" className="bg-[#0f1a2b] p-2 rounded"><i className="fab fa-linkedin-in" /></a>
          <a href="#" className="bg-[#0f1a2b] p-2 rounded"><i className="fab fa-youtube" /></a>
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-4">Quick Links</h3>
        <ul className="space-y-2 text-gray-400">
          <li>About Us</li>
          <li>Our Gallery</li>
          <li>Our Blogs</li>
          <li>FAQ'S</li>
          <li>Contact Us</li>
        </ul>
      </div>

      <div>
        <h3 className="font-semibold mb-4">Our Menu</h3>
        <ul className="space-y-2 text-gray-400">
          <li>Burger King</li>
          <li>Pizza King</li>
          <li>Fresh Food</li>
          <li> Vegetable</li>
          <li>Desserts</li>
        </ul>
      </div>

      <div className="md:col-span-2">
        <h3 className="font-semibold mb-4">Contact Us</h3>
        <p className="text-gray-400">Monday – Friday: <span className="text-orange-500">8am – 4pm</span></p>
        <p className="text-gray-400 mb-4">Saturday: <span className="text-orange-500">8am – 12am</span></p>

        <div className="flex mb-2">
          <input type="email" placeholder="Your email address" className="p-2 rounded-l w-full text-black" />
          <button className="bg-orange-500 px-4 rounded-r">→</button>
        </div>

        <div className="text-gray-400">
          <input type="checkbox" id="privacy" className="mr-1" />
          <label htmlFor="privacy">I agree to the <a href="#" className="text-white underline">Privacy Policy</a>.</label>
        </div>
      </div>
    </div>

    <div className="bg-red-600 text-white text-center py-4 flex justify-between font-bold text-xl">
      <p>© All Copyright 2024 by FreshEat</p>
      <div className="mt-2">
        <button className="bg-red-700 px-4 py-1 mx-1 rounded">Terms & Condition</button>
        <button className="bg-red-700 px-4 py-1 mx-1 rounded">Privacy Policy</button>
      </div>
    </div>
  </footer>
);

export default Footer