import React, { useContext, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Data from "../../assets/assets";
import { IoCheckmarkCircleSharp } from "react-icons/io5";
import { RxPlus } from "react-icons/rx";
import { FaMinus } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa6";
import { FaArrowLeft } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa6";
import { HiX } from "react-icons/hi";
import { UserContext } from "../../Context/UserContext";

const Pro = () => {
  const {AddCart, cart, incriment, RemoveCart, decriment} = useContext(UserContext)

  const { id, category } = useParams();
  const data = Data.find((e) => e.id === parseInt(id));
  const cat = Data.filter((e) => e.category === category);
  const [count, setCount] = useState(1)
  const [des, setDes] = useState(false);
  const [decc, setDecc] = useState(false);
  const [show, setShow] = useState(null);


  const cartQty = cart.find((p)=> p.id == id)


  // console.log(data);

  return (
    <>
      <div className="bg-black min-h-screen">
        <div className="px-4 md:px-20 py-10 md:py-20">
          <div className="flex flex-col md:flex-row gap-8 md:gap-16">
            {/* Image Section */}
            <div className="w-full md:w-1/2">
              <div className="aspect-square bg-gray-900 rounded-lg overflow-hidden">
                <img src={data.image[0]} alt={data.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex gap-4 mt-4 overflow-x-auto pb-2">
                {data.image.slice(1, 4).map((e, i) => {
                  return (
                    <div className="w-24 h-24 flex-shrink-0 cursor-pointer border border-gray-800 rounded overflow-hidden" key={i}>
                      <img
                        src={e}
                        alt=""
                        className="w-full h-full object-cover"
                        onClick={() => setShow(i + 1)}
                      />
                    </div>
                  );
                })}
              </div>
              
              {/* Full Image Modal */}
              <div
                className={` ${
                  show === null ? "hidden" : ""
                } z-[100] w-full h-full fixed inset-0 bg-black/95 flex justify-center items-center p-4`}
              >
                <div
                  onClick={() => setShow(null)}
                  className="text-white text-3xl absolute top-6 right-6 cursor-pointer z-[110]"
                >
                  <HiX />
                </div>
                <div
                  className="text-white text-3xl absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer z-[110]"
                  onClick={() => show > 0 && setShow(show - 1)}
                >
                  <FaArrowLeft />
                </div>
                <div className="max-w-full max-h-full flex items-center justify-center">
                  <img src={data.image[show]} alt="" className="max-w-full max-h-[85vh] object-contain" />
                </div>
                <div
                  className="text-white text-3xl absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer z-[110]"
                  onClick={() => show < data.image.length - 1 && setShow(show + 1)}
                >
                  <FaArrowRight />
                </div>
              </div>
            </div>

            {/* Info Section */}
            <div className="w-full md:w-1/2">
              <div className="text-gray-500 text-sm">
                Home / {data.category} / {data.title}
              </div>
              <div className="text-[#ff4955] mt-4 font-bold md:text-lg">{data.category}</div>
              <div className="font2 text-4xl md:text-6xl mt-2 text-white uppercase leading-tight">
                {data.title}
              </div>
              <div className="text-2xl mt-4 flex items-baseline gap-3">
                <del className="text-gray-600">${data.price}</del>
                <span className="text-white font-bold">
                  ${data.price - (data.price * data.offer) / 100}
                </span>
                <span className="text-gray-400 text-sm font-normal">
                  & Free Shipping
                </span>
              </div>
              <p className="text-gray-300 mt-6 leading-relaxed">
                These notebooks redefine the boundaries of what’s possible with cutting-edge technology and seamless design. They offer a quantum leap in computing, delivering power and elegance in one. Meticulously crafted to inspire creativity and productivity.
              </p>
              
              <div className="flex flex-wrap items-center gap-4 mt-8">
                <div className="flex border border-gray-600 rounded overflow-hidden">
                  <button
                    className="px-4 py-2 text-white hover:bg-gray-800 transition"
                    onClick={() => cartQty?.quantity > 1 ? decriment(cartQty.id) : (count > 1 && setCount(count - 1))}
                  >
                    <FaMinus className="text-sm" />
                  </button>
                  <div className="bg-white px-6 py-2 text-black font-bold flex items-center">
                    {cartQty?.quantity || count}
                  </div>
                  <button
                    className="px-4 py-2 text-white hover:bg-gray-800 transition"
                    onClick={() => cartQty ? incriment(cartQty.id) : setCount(count + 1)}
                  >
                    <RxPlus />
                  </button>
                </div>
                <button 
                  onClick={() => AddCart({ ...data, qty: count })} 
                  className="bg-[#ff4955] cursor-pointer px-10 py-3 text-white uppercase font2 text-2xl hover:bg-[#e63e48] transition flex-1 md:flex-none"
                >
                  Add to Cart
                </button>
              </div>

              <hr className="border-gray-800 my-8" />
              
              <div className="space-y-4">
                <div className="text-gray-400">
                  Category: <span className="text-[#ff4955]">{data.category}</span>
                </div>
                <div className="font-semibold text-gray-300 text-lg">
                  Free shipping on orders over $50!
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-gray-400">
                    <IoCheckmarkCircleSharp className="text-[#ff4955] text-xl flex-shrink-0" />
                    <span>No-Risk Money Back Guarantee!</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400">
                    <IoCheckmarkCircleSharp className="text-[#ff4955] text-xl flex-shrink-0" />
                    <span>No Hassle Refunds</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400">
                    <IoCheckmarkCircleSharp className="text-[#ff4955] text-xl flex-shrink-0" />
                    <span>Secure Payments</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs/Accordion Section */}
          <div className="mt-16 space-y-4">
            <div className="border border-gray-800 rounded overflow-hidden">
              <button 
                className="w-full flex justify-between items-center p-5 bg-gray-900/50 hover:bg-gray-900 transition"
                onClick={() => setDes(!des)}
              >
                <span className="font font-semibold text-xl text-[#ff4955]">Description</span>
                <span className="text-[#ff4955] text-2xl">
                  {des ? <FaMinus /> : <RxPlus />}
                </span>
              </button>
              <div className={`text-gray-300 px-6 py-5 bg-black transition-all duration-300 ${des ? 'block' : 'hidden'}`}>
                Step into a world of unparalleled audio excellence with our line of headphones. Meticulously crafted to deliver a superior listening experience with a perfect harmony of design and sound quality. Elevate your music and entertainment.
              </div>
            </div>

            <div className="border border-gray-800 rounded overflow-hidden">
              <button 
                className="w-full flex justify-between items-center p-5 bg-gray-900/50 hover:bg-gray-900 transition"
                onClick={() => setDecc(!decc)}
              >
                <span className="font font-semibold text-xl text-[#ff4955]">Reviews (0)</span>
                <span className="text-[#ff4955] text-2xl">
                  {decc ? <FaMinus /> : <RxPlus />}
                </span>
              </button>
              <div className={`text-gray-300 px-6 py-5 bg-black transition-all duration-300 ${decc ? 'block' : 'hidden'}`}>
                No reviews yet. Be the first to review this product!
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-24 pb-20">
            <div className="font2 text-4xl md:text-7xl text-white uppercase mb-10">
              Related products
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {cat.map((e) => {
                return (
                  <Link to={`/pro/${e.id}/${e.category}`} key={e.id} className="group">
                    <div className="flex flex-col h-full">
                      <div className="relative overflow-hidden aspect-[4/5] bg-gray-900 rounded">
                        <img src={e.image[0]} alt={e.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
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
        </div>
      </div>
    </>
  );
};

export default Pro;
