import React, { useContext } from "react";
import { BiChevronsRight } from "react-icons/bi";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { UserContext } from "../../Context/UserContext";
import { Link } from "react-router-dom";

const Cart_Page = () => {

  const { cart, RemoveCart, decriment, incriment } = useContext(UserContext);

  console.log(cart);

  return (
    <>
      <div className="bg-[url(https://images.unsplash.com/photo-1533134486753-c833f0ed4866?q=80&w=2070&auto=format&fit=crop)] bg-cover bg-center bg-fixed min-h-screen bg-gray-950">
        <div className="bg-gradient-to-b from-black/90 via-black/40 to-black/90 min-h-screen w-full px-4 md:px-20 py-10 md:py-20">
          <div className="text-center font-extralight text-white font2 text-7xl md:text-9xl uppercase pt-5">
            Cart
          </div>
          <div className="flex justify-center items-center mt-4 gap-2 text-[#ff4955] text-lg">
            <Link to="/" className="text-white hover:text-[#ff4955]">Home</Link>
            <BiChevronsRight className="text-white mt-1" />
            <span className="text-white">Cart</span>
          </div>

          <div className="mt-10 md:mt-20">
            {cart.length === 0 ? (
              <div className="text-white text-2xl md:text-4xl border border-gray-600 px-10 py-10 text-center">
                Your cart is currently empty.
              </div>
            ) : (
              <div className="flex flex-col lg:flex-row gap-10 mt-10">
                <div className="w-full lg:w-2/3 overflow-x-auto">
                  <table className="w-full text-gray-400 border-collapse min-w-[600px]">
                    <thead>
                      <tr className="border-b border-gray-800 text-left">
                        <th className="py-4"></th>
                        <th></th>
                        <th className="font-bold uppercase tracking-wider text-sm">Product</th>
                        <th className="font-bold uppercase tracking-wider text-sm">Price</th>
                        <th className="font-bold uppercase tracking-wider text-sm">Quantity</th>
                        <th className="font-bold uppercase tracking-wider text-sm">Subtotal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                      {cart.map((e, i) => {
                        return (
                          <tr key={i} className="group">
                            <td className="py-6 pr-4">
                              <IoIosCloseCircleOutline
                                className="text-2xl text-gray-500 hover:text-[#ff4955] cursor-pointer transition"
                                onClick={() => RemoveCart(i)}
                              />
                            </td>
                            <td className="py-6 pr-4">
                              <img src={e.image[0]} alt={e.title} className="w-16 h-16 object-cover rounded" />
                            </td>
                            <td className="py-6 pr-8">
                              <div className="text-white font-semibold">{e.title}</div>
                            </td>
                            <td className="py-6 pr-8">
                              <div className="text-white">
                                ${e.price - (e.price * e.offer) / 100}
                              </div>
                            </td>
                            <td className="py-6 pr-8">
                              <div className="flex border border-gray-600 rounded w-fit overflow-hidden">
                                <button
                                  className="px-3 py-1 text-white hover:bg-gray-800"
                                  onClick={() => e.quantity === 1 ? RemoveCart(i) : decriment(e.id)}
                                >
                                  -
                                </button>
                                  <div className="bg-white px-4 py-1 text-black font-bold">
                                    {e.quantity}
                                  </div>
                                <button
                                  className="px-3 py-1 text-white hover:bg-gray-800"
                                  onClick={() => incriment(e.id)}
                                >
                                  +
                                </button>
                              </div>
                            </td>
                            <td className="py-6">
                              <div className="text-[#ff4955] font-bold">
                                ${((e.price - (e.price * e.offer) / 100) * e.quantity).toFixed(2)}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Cart Totals Section */}
                <div className="w-full lg:w-1/3">
                  <div className="bg-gray-900/50 border border-gray-800 p-8 rounded-lg shadow-xl">
                    <h3 className="text-2xl font-bold text-white uppercase font2 mb-6 border-b border-gray-800 pb-4">
                      Cart Totals
                    </h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-gray-400">
                        <span>Subtotal</span>
                        <span className="text-white font-semibold">
                          ${cart.reduce((acc, e) => acc + (e.price - (e.price * e.offer) / 100) * e.quantity, 0).toFixed(2)}
                        </span>
                      </div>
                      <hr className="border-gray-800" />
                      <div className="flex justify-between items-center text-xl font-bold">
                        <span className="text-white">Total</span>
                        <span className="text-[#ff4955]">
                          ${cart.reduce((acc, e) => acc + (e.price - (e.price * e.offer) / 100) * e.quantity, 0).toFixed(2)}
                        </span>
                      </div>
                      <button className="w-full bg-[#ff4955] text-white py-4 mt-6 uppercase font2 text-xl hover:bg-[#e63e48] transition rounded shadow-lg shadow-red-500/10">
                        Proceed to Checkout
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart_Page;
