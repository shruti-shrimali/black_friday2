import React from "react";
import { data, Link } from "react-router-dom";
import Data from "../../assets/assets";
import { FaRegStar } from "react-icons/fa6";

const Product = () => {
  return (
    <>
      <div className="bg-black py-20 px-4 md:px-20">
        <div className="text-center mb-16">
          <div className="font text-2xl md:text-3xl text-[#ff4955]">
            Unbelievable Discounts Await You
          </div>
          <div className="font2 text-4xl md:text-7xl mt-5 text-white uppercase leading-tight">
            Black Friday Madness is Here!
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {Data.slice(0, 4).map((e) => {
            return (
              <Link to={`/pro/${e.id}/${e.category}`} key={e.id} className="group">
                <div className="flex flex-col h-full">
                  <div className="relative overflow-hidden aspect-[4/5]">
                    <img src={e.image[0]} alt={e.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="text-white absolute top-4 left-4 bg-black px-3 py-1 rounded-full text-sm font-bold">
                      -{e.offer}%
                    </div>
                  </div>
                  <div className="text-white font2 text-xl md:text-2xl mt-4 uppercase group-hover:text-[#ff4955] transition-colors">
                    {e.title}
                  </div>
                  <div className="text-red-600 flex my-2">
                    <FaRegStar />
                    <FaRegStar />
                    <FaRegStar />
                    <FaRegStar />
                    <FaRegStar />
                  </div>
                  <div className="flex items-center gap-3 text-lg font-bold">
                    <div className="text-gray-500 line-through decoration-red-600">
                      ${e.price}
                    </div>
                    <div className="text-white">
                      ${e.price - (e.price * e.offer) / 100}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Product;
