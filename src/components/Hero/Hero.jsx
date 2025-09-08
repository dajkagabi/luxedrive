import React from "react";
import { Star, ShieldCheck, Clock } from "lucide-react";
import hero from '../../assets/hero.jpg'

export default function Hero() {
  return (
    <section 
      className="w-full h-screen relative flex items-center justify-center text-center bg-cover bg-center"
      style={{ backgroundImage: `url(${hero})` }}
    >
      <div className="absolute inset-0 bg-black opacity-30"></div>
      
      <div className="relative text-white z-10 p-6">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4">
          Where Quality Meets <br />
          <span className="text-red-500">Reliability</span>
        </h1>
        <p className="text-xl mb-8 max-w-xl mx-auto">
          The perfect choice for every journey.
        </p>

        <div className="flex justify-center space-x-4 mb-8">
          <button className="bg-red-600 text-white px-6 py-3 rounded-md font-medium hover:bg-red-700 transition">
            Explore Fleet 
          </button>
          <button className="border border-white text-white px-6 py-3 rounded-md font-medium hover:bg-white hover:text-red-600 transition">
            Watch Video
          </button>
        </div>

        <div className="flex flex-wrap justify-center items-center space-x-8 text-gray-200">
          <div className="flex items-center space-x-2 my-2">
            <Star className="w-5 h-5 text-red-500" />
            <span>5-Star Service</span>
          </div>
          <div className="flex items-center space-x-2 my-2">
            <ShieldCheck className="w-5 h-5 text-red-500" />
            <span>Fully Insured</span>
          </div>
          <div className="flex items-center space-x-2 my-2">
            <Clock className="w-5 h-5 text-red-500" />
            <span>24/7 Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}