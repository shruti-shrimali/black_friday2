import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-gray-800">
      <div className="px-4 md:px-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Column 1: About */}
          <div className="space-y-6">
            <Link to="/">
              <img
                src="https://websitedemos.net/black-friday-04/wp-content/uploads/sites/1419/2023/11/logo-me.svg"
                alt="Logo"
                className="h-10"
              />
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Elevate your lifestyle with our curated collection of premium products. From cutting-edge electronics to timeless fashion, we bring you the best deals for your daily needs.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-gray-700 flex items-center justify-center rounded-full hover:bg-[#ff4955] hover:border-[#ff4955] transition-all duration-300">
                <FaFacebookF className="text-sm" />
              </a>
              <a href="#" className="w-10 h-10 border border-gray-700 flex items-center justify-center rounded-full hover:bg-[#ff4955] hover:border-[#ff4955] transition-all duration-300">
                <FaTwitter className="text-sm" />
              </a>
              <a href="#" className="w-10 h-10 border border-gray-700 flex items-center justify-center rounded-full hover:bg-[#ff4955] hover:border-[#ff4955] transition-all duration-300">
                <FaInstagram className="text-sm" />
              </a>
              <a href="#" className="w-10 h-10 border border-gray-700 flex items-center justify-center rounded-full hover:bg-[#ff4955] hover:border-[#ff4955] transition-all duration-300">
                <FaLinkedinIn className="text-sm" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-bold uppercase font2 tracking-wider mb-8 border-b-2 border-[#ff4955] w-fit pb-1">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/" className="text-gray-400 hover:text-[#ff4955] transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/shop" className="text-gray-400 hover:text-[#ff4955] transition-colors">Shop</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-[#ff4955] transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-[#ff4955] transition-colors">Contact Us</Link>
              </li>
              <li>
                <Link to="/cart_page" className="text-gray-400 hover:text-[#ff4955] transition-colors">My Cart</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-xl font-bold uppercase font2 tracking-wider mb-8 border-b-2 border-[#ff4955] w-fit pb-1">Contact Us</h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <FaMapMarkerAlt className="text-[#ff4955] text-xl flex-shrink-0" />
                <span className="text-gray-400">2972 Westheimer Rd. Santa Ana, Illinois 85486</span>
              </li>
              <li className="flex gap-4">
                <FaPhoneAlt className="text-[#ff4955] text-lg flex-shrink-0" />
                <span className="text-gray-400">(405) 555-0128</span>
              </li>
              <li className="flex gap-4">
                <FaEnvelope className="text-[#ff4955] text-lg flex-shrink-0" />
                <span className="text-gray-400">hello@example.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-xl font-bold uppercase font2 tracking-wider mb-8 border-b-2 border-[#ff4955] w-fit pb-1">Newsletter</h3>
            <p className="text-gray-400 mb-6">Subscribe to get the latest update on sales and exclusive offers.</p>
            <div className="flex flex-col gap-4">
              <input
                type="email"
                placeholder="Your Email Address"
                className="bg-gray-900 border border-gray-800 text-white px-4 py-3 rounded outline-none focus:border-[#ff4955] transition-colors"
              />
              <button className="bg-[#ff4955] py-3 px-6 uppercase font-bold tracking-widest hover:bg-[#e63e48] transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <hr className="border-gray-800 my-16" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-sm">
          <p>© 2024 Black Friday Store. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
