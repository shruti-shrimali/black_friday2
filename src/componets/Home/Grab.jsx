import React from "react";

const Grab = () => {
  return (
    <>
      <div>
      <div className="bg-black py-10">
        {/* First Promo Section */}
        <div className="mx-4 md:mx-20 bg-[url(https://websitedemos.net/black-friday-04/wp-content/uploads/sites/1419/2023/11/bg-006.jpg)] bg-center bg-cover min-h-[400px] md:h-auto overflow-hidden">
          <div className="flex flex-col md:flex-row items-center">
            <div className="p-8 md:pt-20 md:ps-20 md:pb-20 text-center md:text-left">
              <div className="font text-[#ff4955] text-2xl md:text-3xl">
                Up to 50% Off
              </div>
              <div className="font2 text-4xl md:text-7xl mt-5 uppercase text-white leading-tight">
                Grab Your Favorites Before They're Gone
              </div>
              <div className="text-white mt-5 max-w-md mx-auto md:mx-0">
                You can trust us to bring you the latest technology at unbeatable prices. Don’t miss this limited-time opportunity to upgrade your audio game. Grab your perfect pair now!
              </div>
              <button className='bg-[#ff4955] cursor-pointer px-8 mt-10 text-white py-3 uppercase font2 text-xl md:text-2xl hover:bg-[#e63e48] transition-colors'>Shop Now</button>
            </div>
            <div className="w-full md:w-1/2 flex justify-center md:justify-end mt-8 md:mt-0 px-4">
              <img src="https://websitedemos.net/black-friday-04/wp-content/uploads/sites/1419/2023/11/headphone-01.png" alt="Headphones" className="h-auto max-h-[400px] md:max-h-[610px] object-contain" />
            </div>
          </div>
        </div>

        {/* Second Promo Section */}
        <div className="mx-4 md:mx-20 mt-10 md:mt-20">
          <div className="flex flex-col md:flex-row gap-10">
            <div className="flex-1 text-center md:text-left">
              <div className="font text-[#ff4955] text-2xl md:text-3xl">
                Black Friday Exclusive
              </div>
              <div className="font2 text-4xl md:text-7xl uppercase mt-5 text-white leading-tight">
                Save big: <span className="text-[#ff4955]"> Up to 75% <br className="hidden md:block" /> Off</span> on Headphones
              </div>
              <div className="text-white mt-8 md:mt-10 max-w-lg mx-auto md:mx-0">
                You can trust us to bring you the latest technology at unbeatable prices. Don’t miss this limited-time opportunity to upgrade your audio game.
              </div>
              <button className='bg-[#ff4955] cursor-pointer px-8 mt-10 text-white py-3 uppercase font2 text-xl md:text-2xl hover:bg-[#e63e48] transition-colors'>Shop Now</button>
            </div>
            <div className="flex-1 flex flex-col md:flex-row items-center gap-4">
              <img src="https://websitedemos.net/black-friday-04/wp-content/uploads/sites/1419/2023/11/image.jpg" alt="Lifestyle" className="w-1/2 md:w-[30%] h-48 object-cover rounded" />
              <img src="https://websitedemos.net/black-friday-04/wp-content/uploads/sites/1419/2023/11/headphones-img-02.jpg" alt="Headphones" className="w-full md:w-full h-auto max-h-[400px] object-cover rounded" />
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default Grab;
