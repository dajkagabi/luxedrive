import React from "react";
import { Users, Zap } from "lucide-react";
import img1 from '../../assets/lambo.jpg';
import img2 from '../../assets/rolls.jpg';
import img3 from '../../assets/fer.jpg';
import img4 from '../../assets/mc.jpg';
import img5 from '../../assets/bently.jpg';
import img6 from '../../assets/por.jpg';

export default function Fleet() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-12">
   

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Our <span className="text-red-600">Premium</span> Fleet
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Discover our meticulously curated collection of the world’s most
            prestigious vehicles, each maintained to perfection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <FleetCard
            image={img1}
            label="Supercar"
            title="Lamborghini Huracán"
            price="$1,200"
            engine="V10"
            seats="2"
            hp="630hp"
          />

          {/* Card 2 */}
          <FleetCard
            image={img2}
            label="Ultra Luxury"
            title="Rolls-Royce Phantom"
            price="$2,500"
            engine="V12"
            seats="4"
            hp="563hp"
          />

          {/* Card 3 */}
          <FleetCard
            image={img3}
            label="Supercar"
            title="Ferrari 488 GTB"
            price="$1,500"
            engine="V8"
            seats="2"
            hp="661hp"
          />

          {/* Card 4 */}
          <FleetCard
            image={img4}
            label="Supercar"
            title="McLaren 720S"
            price="$1,800"
            engine="V8"
            seats="2"
            hp="710hp"
          />

          {/* Card 5 */}
          <FleetCard
            image={img5}
            label="Luxury"
            title="Bentley Continental GT"
            price="$1,400"
            engine="W12"
            seats="4"
            hp="626hp"
          />

          {/* Card 6 */}
          <FleetCard
            image={img6}
            label="Supercar"
            title="Porsche 911 Turbo S"
            price="$1,600"
            engine="Flat-6"
            seats="2+2"
            hp="640hp"
          />
        </div>
      </div>
    </section>
  );
}


function FleetCard({ image, label, title, price, engine, seats, hp }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-56 object-cover"
        />
        <span className="absolute top-3 left-3 bg-red-600 text-white text-sm font-medium px-3 py-1 rounded">
          {label}
        </span>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">Starting from</p>
        <p className="text-red-600 text-xl font-bold mb-4">
          {price}{" "}
          <span className="text-gray-600 text-sm font-normal">per day</span>
        </p>
        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
          <span>{engine}</span>
          <span className="flex items-center">
            <Users className="w-4 h-4 mr-1 text-red-600" /> {seats}
          </span>
          <span className="flex items-center">
            <Zap className="w-4 h-4 mr-1 text-red-600" /> {hp}
          </span>
        </div>
        <button className="w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition">
          Reserve Now 
        </button>
      </div>
    </div>
  );
}
