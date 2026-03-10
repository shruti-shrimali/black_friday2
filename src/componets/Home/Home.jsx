import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Grab from "./Grab";
import Product from "./Product";
import Limited from "./Limited";
import Testimonials from "./Testimonials";


const Home = () => {
 
  const[timerDays,setTimerDays]=useState('00')
  const[timerHour,setTimerHours]=useState('00')
  const[timerMinutes,setTimerMinutes]=useState('00')
  const [timerSeconds,setTimerSeconds]=useState('00')

  let interval= useRef();

  const startTimer =()=>{
    const countdownDate = new Date("January 30,2027 00:00:00").getTime()
    interval = setInterval(()=>{
      let nowTime = new Date().getTime()
      let distance = countdownDate - nowTime;

      const days =Math.floor(distance/(24*60*60*1000)),
      hours =Math.floor((distance % (24*60*60*1000))/(60*60*1000)),
      minutes = Math.floor((distance%(60*60*1000))/(60*1000)),
      seconds =Math.floor((distance%(60*1000))/(1000));
      

      if (distance < 0){
        clearInterval(interval.current)

      }else{
        setTimerDays(days)
        setTimerHours(hours)
        setTimerMinutes(minutes)
        setTimerSeconds(seconds)
      }
    },1000)
  }
  useEffect(()=>{
    startTimer()
    return()=>{
      clearInterval(interval.current)
    }
  })
  return (
    <>
      <div className="relative">
        <div className="bg-[url(https://images.unsplash.com/photo-1533134486753-c833f0ed4866?q=80&w=2070&auto=format&fit=crop)] min-h-screen bg-cover bg-center bg-fixed bg-gray-950">
          <div className="bg-gradient-to-b from-black/95 via-black/40 to-black/95 min-h-screen w-full flex flex-col justify-center items-center px-4 md:px-20 py-10">
            <div className="text-center max-w-4xl">
              <div className="text-xl md:text-3xl font text-[#ff4955]">
                Hurry, Black Friday is Almost Here!
              </div>
              <div className="text-4xl md:text-8xl mt-3 font-semibold font2 text-white uppercase leading-tight">
                Time Left Until Our
                <br />
                <span className="text-[#ff4955]">
                  Biggest Sale of the Year Begins
                </span>
              </div>
              <Link to="/#">
                <button className="bg-[#ff4955] cursor-pointer px-6 md:px-8 mt-8 md:mt-12 text-white py-3 uppercase font2 text-xl md:text-2xl hover:bg-[#e63e48] transition-colors">
                  set reminder
                </button>
              </Link>
            </div>

            {/* Countdown timer */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-12 md:mt-20 w-full max-w-5xl">
              <div className="aspect-square border border-gray-300 flex flex-col justify-center items-center text-white p-4">
                <div className="font2 text-5xl md:text-9xl">{timerDays}</div>
                <div className="text-sm md:text-base">DAYS</div>
              </div>
              <div className="aspect-square border border-gray-300 flex flex-col justify-center items-center text-white p-4">
                <div className="font2 text-5xl md:text-9xl">{timerHour}</div>
                <div className="text-sm md:text-base uppercase">Hours</div>
              </div>
              <div className="aspect-square border border-gray-300 flex flex-col justify-center items-center text-white p-4">
                <div className="font2 text-5xl md:text-9xl">{timerMinutes}</div>
                <div className="text-sm md:text-base uppercase">Minutes</div>
              </div>
              <div className="aspect-square border border-gray-300 flex flex-col justify-center items-center text-white p-4">
                <div className="font2 text-5xl md:text-9xl">{timerSeconds}</div>
                <div className="text-sm md:text-base uppercase">Seconds</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Grab />
      <Product />
      <Limited />
      <Testimonials />
    </>
  );
};

export default Home;
