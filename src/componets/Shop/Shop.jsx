import React from "react";
import { BiChevronsRight } from "react-icons/bi";
import Data from "../../assets/assets";
import { FaRegStar } from "react-icons/fa6";
import { Link } from "react-router-dom";
const Shop = () => {
  return (
    <>
      <div className="bg-[url(https://images.unsplash.com/photo-1533134486753-c833f0ed4866?q=80&w=2070&auto=format&fit=crop)] bg-cover bg-center bg-fixed min-h-screen bg-gray-950">
        <div className="bg-gradient-to-b from-black/90 via-black/40 to-black/90 min-h-screen w-full px-4 md:px-20 py-10 md:py-20">
          <div className="text-center font-extralight text-white font2 text-6xl md:text-8xl pt-5">
            SHOP
          </div>
          <div className="flex justify-center items-center mt-4 gap-2 text-[#ff4955] text-lg">
            <Link to="/" className="text-white hover:text-[#ff4955]">Home</Link>
            <BiChevronsRight className="text-white mt-1" />
            <span className="text-white">Shop</span>
          </div>
          <div className="text-white mt-10 md:mt-20">Showing {Data.length} results</div>
          <div className="mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {Data.map((e) => {
                return (
                  <Link to={`/pro/${e.id}/${e.category}`} key={e.id} className="group">
                    <div className="flex flex-col h-full">
                      <div className="relative overflow-hidden aspect-[4/5] bg-gray-900">
                        <img
                          src={e.image[0]}
                          alt={e.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        />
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
          <hr className="text-gray-500 mt-30 pb-5" />
        </div>
      </div>
    </>
  );
};

export default Shop;
