import React, { useContext, useState } from "react";
import { PiHandbagSimpleFill } from "react-icons/pi";
import { HiMenu, HiX } from "react-icons/hi";
import { Link, NavLink } from "react-router-dom";
import { UserContext } from "../Context/UserContext";

const Navbar = () => {
  const { cart } = useContext(UserContext);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="bg-[url(https://images.unsplash.com/photo-1533134486753-c833f0ed4866?q=80&w=2070&auto=format&fit=crop)] h-20 bg-cover bg-center bg-fixed bg-gray-950 sticky top-0 z-50">
        <div className="bg-black/80 h-full w-full">
          <div className="flex justify-between items-center h-full px-4 md:px-20">
            {/* Logo */}
            <div>
              <Link to="/">
                <img
                  src="https://websitedemos.net/black-friday-04/wp-content/uploads/sites/1419/2023/11/logo-me.svg"
                  alt="Logo"
                  className="h-8 md:h-10"
                />
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <ul className="flex gap-10 text-white font-medium">
                <NavLink to="/" className={({ isActive }) => (isActive ? "text-[#ff4955]" : "")}>
                  <li className="cursor-pointer hover:text-[#ff4955] transition-colors">HOME</li>
                </NavLink>
                <NavLink to="/shop" className={({ isActive }) => (isActive ? "text-[#ff4955]" : "")}>
                  <li className="cursor-pointer hover:text-[#ff4955] transition-colors">SHOP</li>
                </NavLink>
                <NavLink to="/about" className={({ isActive }) => (isActive ? "text-[#ff4955]" : "")}>
                  <li className="cursor-pointer hover:text-[#ff4955] transition-colors">ABOUT</li>
                </NavLink>
                <NavLink to="/contact" className={({ isActive }) => (isActive ? "text-[#ff4955]" : "")}>
                  <li className="cursor-pointer hover:text-[#ff4955] transition-colors">CONTACT</li>
                </NavLink>
              </ul>
            </div>

            {/* Icons Section */}
            <div className="flex items-center gap-4">
              <Link to="/cart_page">
                <div className="flex relative">
                  <PiHandbagSimpleFill className="text-[#ff4955] text-2xl" />
                  <div className="absolute -top-2 -right-2 w-5 h-5 flex justify-center items-center text-white font-bold bg-red-500 rounded-full text-xs">
                    {cart?.length || 0}
                  </div>
                </div>
              </Link>

              {/* Hamburger Button */}
              <button
                className="md:hidden text-white text-3xl focus:outline-none"
                onClick={() => setIsOpen(!isOpen)}
              >
                {isOpen ? <HiX /> : <HiMenu />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Overlay */}
          <div
            className={`fixed inset-0 bg-black/98 z-[60] flex flex-col items-center justify-center gap-8 text-2xl text-white transition-transform duration-500 md:hidden ${
              isOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            {/* Dedicated Close Button inside Overlay */}
            <button
              className="absolute top-6 right-6 text-white text-4xl focus:outline-none hover:text-[#ff4955] transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <HiX />
            </button>

            <NavLink to="/" onClick={() => setIsOpen(false)} className={({ isActive }) => (isActive ? "text-[#ff4955]" : "hover:text-[#ff4955] transition-colors")}>
              HOME
            </NavLink>
            <NavLink to="/shop" onClick={() => setIsOpen(false)} className={({ isActive }) => (isActive ? "text-[#ff4955]" : "hover:text-[#ff4955] transition-colors")}>
              SHOP
            </NavLink>
            <NavLink to="/about" onClick={() => setIsOpen(false)} className={({ isActive }) => (isActive ? "text-[#ff4955]" : "hover:text-[#ff4955] transition-colors")}>
              ABOUT
            </NavLink>
            <NavLink to="/contact" onClick={() => setIsOpen(false)} className={({ isActive }) => (isActive ? "text-[#ff4955]" : "hover:text-[#ff4955] transition-colors")}>
              CONTACT
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
