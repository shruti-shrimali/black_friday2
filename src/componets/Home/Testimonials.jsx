import React from "react";
import { FaStar } from "react-icons/fa";
const Testimonials = () => {
  return (
    <>
      <div className="bg-black pt-10 md:pt-30 min-h-screen">
        <div className="mx-4 md:mx-20 bg-[url(https://websitedemos.net/black-friday-04/wp-content/uploads/sites/1419/2023/11/testimonials.jpg)] min-h-[500px] md:h-160 bg-cover bg-center relative bg-fixed">
          <div className="bg-black/70 h-full w-full py-20 px-4 md:px-20">
            <div className="text-center md:text-left">
              <div className="font font-semibold text-2xl md:text-3xl text-[#ff4955]">
                What Our Clients Say
              </div>
              <div className="font2 text-4xl md:text-7xl mt-5 text-white uppercase leading-tight">
                Customer testimonials
              </div>
              <div className="flex flex-col md:flex-row gap-10 mt-10 md:mt-20">
                <div className="flex-1">
                  <div className="flex text-xl text-[#f0ad4e] justify-center md:justify-start">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                  </div>
                  <div className="mt-5 font-semibold text-gray-300 max-w-md mx-auto md:mx-0">
                    "I couldn't be happier with my Black Friday Shop experience. The deals were incredible, and the quality of the products I purchased exceeded my expectation."
                  </div>
                  <div className="mt-5 font-bold text-white">
                    James Oliver
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex text-xl text-[#f0ad4e] justify-center md:justify-start">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                  </div>
                  <div className="mt-5 font-semibold text-gray-300 max-w-md mx-auto md:mx-0">
                    "Absolutely thrilled with my experience at this online store! The selection is fantastic, the prices are unbeatable, and the customer service is top-notch."
                  </div>
                  <div className="mt-5 font-bold text-white">
                    Daniel Taylor
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Promo Section */}
        <div className="bg-[url(https://images.unsplash.com/photo-1533134486753-c833f0ed4866?q=80&w=2070&auto=format&fit=crop)] bg-cover bg-center bg-fixed mt-10 md:-mt-20 relative z-10 bg-gray-950 border-t border-gray-800">
          <div className="bg-gradient-to-b from-black/95 via-black/40 to-black/95 h-full w-full py-20 px-4">
            <div className="text-center max-w-4xl mx-auto">
              <div className="font text-2xl md:text-3xl text-[#ff4955]">
                Black Friday Sale
              </div>
              <div className="font2 text-4xl md:text-7xl mt-5 text-white uppercase leading-tight">
                Save Big: Up to <span className="text-[#ff4955]"> 60% Off</span> on All Products
              </div>
              <div className="mx-auto mt-8 text-gray-300 md:text-lg max-w-2xl">
                Don’t miss this exclusive opportunity to embark on a journey of unbeatable savings and cutting-edge technology. It’s time to secure the best deals and upgrade your experience.
              </div>
              <button className='bg-[#ff4955] cursor-pointer px-8 mt-12 text-white py-3 uppercase font2 text-xl md:text-2xl hover:bg-[#e63e48] transition-colors'>Shop Deals</button>
              <hr className="border-gray-800 mt-20" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Testimonials;
