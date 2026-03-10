import React, { useState } from "react";
import { RiMapPin2Fill } from "react-icons/ri";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";

const Contact = () => {
  const [form, setForm] = useState({
    first: "",
    last: "",
    email: "",
    msg: "",
  });
  const handelchange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const handelsubmit = (e) => {
    e.preventDefault();
    console.log(form);
    setForm({
      first: "",
      last: "",
      email: "",
      msg: "",
    });
  };
  return (
    <>
      <div className="bg-[url(https://images.unsplash.com/photo-1533134486753-c833f0ed4866?q=80&w=2070&auto=format&fit=crop)] bg-cover bg-center bg-fixed bg-gray-950">
        <div className="bg-gradient-to-b from-black/90 via-black/40 to-black/90 w-full px-4 md:px-20 py-10 md:py-20 flex flex-col items-center">
          <div className="text-center font-semibold text-xl md:text-2xl text-[#ff4955] pt-5 font">
            Let's Talk
          </div>
          <div className="text-center font-extralight text-white font2 text-6xl md:text-8xl mt-2 uppercase">
            Contact Us
          </div>
          
          <div className="flex flex-col lg:flex-row gap-16 mt-16 md:mt-24 w-full">
            <div className="w-full lg:w-1/2">
              <div className="font2 text-white text-5xl md:text-7xl uppercase leading-tight">
                Get in touch
              </div>
              <p className="text-gray-400 mt-6 text-lg">
                Have questions or need assistance? Our friendly and responsive customer support team is here to help you with anything you need.
              </p>
              
              <div className="space-y-8 mt-12">
                <div className="flex gap-6 items-start">
                  <RiMapPin2Fill className="text-[#ff4955] text-3xl mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-2xl text-white font2 uppercase mb-2">Address</div>
                    <div className="text-gray-300 text-lg">2972 Westheimer Rd. Santa Ana, Illinois 85486</div>
                  </div>
                </div>
                <hr className="border-gray-800" />
                
                <div className="flex gap-6 items-start">
                  <FaPhoneAlt className="text-[#ff4955] text-2xl mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-2xl text-white font2 uppercase mb-2">Phone</div>
                    <div className="text-gray-300 text-lg">(405) 555-0128</div>
                  </div>
                </div>
                <hr className="border-gray-800" />

                <div className="flex gap-6 items-start">
                  <MdEmail className="text-[#ff4955] text-3xl mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-2xl text-white font2 uppercase mb-2">Email</div>
                    <div className="text-gray-300 text-lg">hello@example.com</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2 bg-gray-950/40 p-8 md:p-12 rounded-xl border border-gray-800 shadow-xl">
              <form onSubmit={handelsubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font">
                  <div className="space-y-2">
                    <label className="text-gray-300 text-lg">First Name *</label>
                    <input
                      name="first"
                      value={form.first}
                      type="text"
                      onChange={handelchange}
                      className="w-full bg-white text-black h-12 px-4 rounded focus:ring-2 focus:ring-[#ff4955] outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-gray-300 text-lg">Last Name *</label>
                    <input
                      name="last"
                      value={form.last}
                      type="text"
                      onChange={handelchange}
                      className="w-full bg-white text-black h-12 px-4 rounded focus:ring-2 focus:ring-[#ff4955] outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-gray-300 text-lg font">Email *</label>
                  <input
                    name="email"
                    value={form.email}
                    type="email"
                    onChange={handelchange}
                    className="w-full bg-white text-black h-12 px-4 rounded focus:ring-2 focus:ring-[#ff4955] outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-gray-300 text-lg font">Message</label>
                  <textarea
                    name="msg"
                    value={form.msg}
                    onChange={handelchange}
                    className="w-full bg-white text-black h-40 px-4 py-3 rounded focus:ring-2 focus:ring-[#ff4955] outline-none resize-none"
                  />
                </div>

                <button className="w-full md:w-auto bg-[#ff4955] cursor-pointer px-12 py-3 text-white uppercase font2 text-2xl hover:bg-[#e63e48] transition shadow-lg shadow-red-500/20">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[url(https://images.unsplash.com/photo-1533134486753-c833f0ed4866?q=80&w=2070&auto=format&fit=crop)] bg-cover bg-center bg-fixed bg-gray-950">
        <div className="bg-gradient-to-b from-black/90 via-black/40 to-black/90 w-full py-20 px-4 md:px-20 text-center">
          <div className="max-w-5xl mx-auto">
            <div className="text-2xl md:text-3xl font text-[#ff4955]">
              Black Friday Sale
            </div>
            <div className="text-4xl md:text-8xl mt-4 font2 text-white uppercase leading-tight">
              Save Big: Up to <span className="text-[#ff4955]">60% Off</span>
              <br className="hidden md:block" /> on All Products
            </div>
            <p className="text-gray-400 mt-8 max-w-2xl mx-auto leading-relaxed md:text-lg">
              Don’t miss this exclusive opportunity to embark on a journey of unbeatable savings and cutting-edge technology. It’s time to secure the best deals!
            </p>
            <button className="bg-[#ff4955] cursor-pointer px-10 py-3 mt-10 text-white uppercase font2 text-2xl hover:bg-[#e63e48] transition">
              Shop deals
            </button>
            <hr className="border-gray-800 mt-20" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
