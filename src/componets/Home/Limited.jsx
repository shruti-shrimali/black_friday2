import React from "react";
import { FaTruck } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";
import { RxReload } from "react-icons/rx";


const Limited = () => {
  return (
    <>
      <div className="bg-black py-10">
        <div className="mx-4 md:mx-20 bg-[url(https://websitedemos.net/black-friday-04/wp-content/uploads/sites/1419/2023/11/bg-07.jpg)] min-h-[400px] md:h-150 bg-cover bg-center relative">
          <div className="bg-black/70 h-full w-full flex items-center justify-center p-8">
            <div className="text-center max-w-4xl">
              <div className="font font-semibold text-2xl md:text-3xl text-[#ff4955]">
                Limited-Time Offer
              </div>
              <div className="font2 text-4xl md:text-7xl mt-5 text-white uppercase leading-tight">
                Save Big: Up to
                <span className="text-[#ff4955]"> 60% Off </span>on All
                Headphones
              </div>
              <div className="font2 text-xl md:text-2xl text-white uppercase mt-5">
                Act Fast Before They're Gone
              </div>
              <button className="bg-[#ff4955] cursor-pointer px-8 mt-10 text-white py-3 uppercase font2 text-xl md:text-2xl hover:bg-[#e63e48] transition-colors">
                Shop Now
              </button>
            </div>
          </div>
        </div>

        <div className="mt-20 md:mt-40 grid grid-cols-1 md:grid-cols-2 gap-10 px-4 md:px-20">
          <div className="hidden md:block"></div>
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="font text-[#ff4955] text-xl md:text-2xl">
              Why Choose BlackFridayShop?
            </div>
            <div className="font2 text-4xl md:text-7xl mt-3 text-white uppercase leading-tight max-w-md">
              the joy of shopping at its best
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-10">
              <div>
                <div className="text-white text-3xl md:text-4xl mb-3">
                  <FaTruck />
                </div>
                <div className="font2 uppercase text-xl md:text-2xl text-white">
                  Free Shipping
                </div>
                <div className="mt-3 text-gray-400 max-w-[240px]">
                  Delight in seamless free shipping, enhancing your shopping experience.
                </div>
              </div>
              
              <div>
                <div className="text-white text-3xl md:text-4xl mb-3">
                  <FaLock />
                </div>
                <div className="font2 uppercase text-xl md:text-2xl text-white">
                  Secure Payments
                </div>
                <div className="mt-3 text-gray-400 max-w-[240px]">
                  Shop with confidence using our secure payment methods.
                </div>
              </div>

              <div>
                <div className="text-white text-3xl md:text-4xl mb-3">
                  <FaMapMarkerAlt />
                </div>
                <div className="font2 uppercase text-xl md:text-2xl text-white">
                  Order Tracking
                </div>
                <div className="mt-3 text-gray-400 max-w-[240px]">
                  Track your order effortlessly with our streamlined system.
                </div>
              </div>

              <div>
                <div className="text-white text-3xl md:text-4xl mb-3">
                  <RxReload />
                </div>
                <div className="font2 uppercase text-xl md:text-2xl text-white">
                  Easy Returns
                </div>
                <div className="mt-3 text-gray-400 max-w-[240px]">
                  Celebrate worry-free shopping with our hassle-free returns.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Limited;
