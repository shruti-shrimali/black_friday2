import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaTruck } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";
import { RxReload } from "react-icons/rx";

const About = () => {
  return (
    <>
      <div className="bg-[url(https://images.unsplash.com/photo-1533134486753-c833f0ed4866?q=80&w=2070&auto=format&fit=crop)] bg-cover bg-center bg-fixed bg-gray-950">
        <div className="bg-gradient-to-b from-black/90 via-black/40 to-black/90 w-full px-4 md:px-20 py-10 md:py-20">
          <div className="text-center font-extralight text-xl md:text-2xl text-[#ff4955] pt-5 font">
            A Few Words
          </div>
          <div className="text-center font-extralight text-white font2 text-6xl md:text-8xl mt-2 uppercase">
            About Us
          </div>
          <div className="mx-0 md:mx-20 mt-10 md:mt-20 bg-[url(https://websitedemos.net/black-friday-04/wp-content/uploads/sites/1419/2023/11/about-02.jpg)] h-64 md:h-80 bg-cover bg-center relative bg-fixed rounded-lg"></div>
        </div>
      </div>

      <div className="bg-black w-full py-16 md:py-24 px-4 md:px-20 lg:px-40">
        <div className="font text-[#ff4955] text-2xl md:text-3xl">Our Story</div>
        <div className="font2 text-4xl md:text-7xl uppercase mt-5 text-white leading-tight">
          Our story is one of <br className="hidden md:block" />
          <span className="text-[#ff4955]">
            passion, perseverance, <br className="hidden md:block" /> and commitment
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12 md:mt-20">
          <div className="font2 text-white text-2xl md:text-3xl uppercase leading-snug">
            Our journey began when a group of dedicated individuals, fueled by a shared love for exceptional deals and unmatched savings, came together to create a shopping experience like no other
          </div>
          <div className="space-y-6">
            <div className="text-gray-300 text-lg">
              Founded in 2008, BlackFridayShop set out with a simple mission – to make Black Friday accessible to everyone, delivering the thrill of unbeatable discounts to your fingertips. Over the years, we've dedicated ourselves to curating the finest selection of products.
            </div>
            <div className="text-gray-300 text-lg">
              What sets us apart is our relentless pursuit of quality and value. We've scoured the market for the finest products, establishing partnerships with trusted brands that share our commitment to excellence.
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black pb-10 px-4 md:px-20">
        <div className="bg-[url(https://websitedemos.net/black-friday-04/wp-content/uploads/sites/1419/2023/11/about-01.jpg)] min-h-[300px] md:h-120 bg-cover bg-center rounded-lg overflow-hidden">
          <div className="bg-black/70 h-full w-full flex items-center justify-center p-8">
            <div className="text-center max-w-3xl">
              <div className="font2 text-2xl md:text-3xl text-white uppercase tracking-wider">
                boundless love for saving
              </div>
              <div className="font text-xl md:text-2xl mt-6 text-white leading-relaxed">
                "We've scoured the market for the finest products, establishing partnerships with trusted brands that share our commitment to excellence!"
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black px-4 md:px-20 py-16 md:py-24">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2">
            <div className="font text-[#ff4955] text-2xl md:text-3xl">Our Values</div>
            <div className="font2 text-4xl md:text-7xl uppercase mt-5 text-white leading-tight">
              Our values are at the heart of everything we do
            </div>
            <div className="text-gray-300 text-lg mt-8 space-y-4">
              <p>
                Our values are the foundation upon which BlackFridayShop is built. They’re not just words on a page; they’re the principles that drive our everyday actions and decisions. We are dedicated to upholding these values.
              </p>
              <p>
                Thank you for choosing BlackFridayShop, where our values meet your expectations.
              </p>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <img
              src="https://websitedemos.net/black-friday-04/wp-content/uploads/sites/1419/2023/11/about-03.jpg"
              alt="Our Values"
              className="w-full h-auto rounded-lg shadow-2xl shadow-indigo-500/10"
            />
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="hidden md:block"></div>
          <div className="space-y-12">
            <div className="text-center md:text-left">
              <div className="font text-[#ff4955] text-2xl">
                Why Choose BlackFridayShop?
              </div>
              <div className="font2 text-4xl md:text-7xl mt-3 text-white uppercase leading-tight">
                the joy of shopping at its best
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <FaTruck className="text-[#ff4955] text-4xl mb-4" />
                <div className="font2 uppercase text-2xl text-white">Free Shipping</div>
                <p className="mt-3 text-gray-400 max-w-xs">Delight in seamless free shipping, enhancing your shopping experience.</p>
              </div>
              
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <FaLock className="text-[#ff4955] text-4xl mb-4" />
                <div className="font2 uppercase text-2xl text-white">Secure Payments</div>
                <p className="mt-3 text-gray-400 max-w-xs">Shop with confidence using our secure payment methods.</p>
              </div>

              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <FaMapMarkerAlt className="text-[#ff4955] text-4xl mb-4" />
                <div className="font2 uppercase text-2xl text-white">Order Tracking</div>
                <p className="mt-3 text-gray-400 max-w-xs">Track your order effortlessly with our streamlined system.</p>
              </div>

              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <RxReload className="text-[#ff4955] text-4xl mb-4" />
                <div className="font2 uppercase text-2xl text-white">Easy Returns</div>
                <p className="mt-3 text-gray-400 max-w-xs">Celebrate worry-free shopping with our hassle-free returns.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[url(https://websitedemos.net/black-friday-04/wp-content/uploads/sites/1419/2023/11/bg-0001-c.jpg)] bg-cover bg-center">
        <div className="bg-black/80 w-full py-20 px-4 md:px-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="font text-2xl md:text-3xl text-[#ff4955]">
              Black Friday Sale
            </div>
            <div className="font2 text-4xl md:text-7xl mt-5 text-white uppercase leading-tight">
              Save Big: Up to <span className="text-[#ff4955]"> 60% Off</span> on All Products
            </div>
            <div className="mt-8 text-gray-300 md:text-lg max-w-2xl mx-auto leading-relaxed">
              Don’t miss this exclusive opportunity to embark on a journey of unbeatable savings and cutting-edge technology. It’s time to secure the best deals and upgrade your experience.
            </div>
            <button className="bg-[#ff4955] cursor-pointer px-10 py-3 mt-10 text-white py-3 uppercase font2 text-2xl hover:bg-[#e63e48] transition">
              Shop Deals
            </button>
            <hr className="border-gray-800 mt-20" />
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
