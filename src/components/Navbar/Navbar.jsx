import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full flex items-center justify-between px-6 py-4 shadow-sm bg-white">

      <div className="text-2xl font-bold">
      <Link to="/">
        <span className="text-red-600">LUXE</span>
        <span className="text-gray-900">DRIVE</span>
        </Link>
      </div>

      {/* Desktop  */}
      <div className="hidden md:flex items-center space-x-8">
        <Link to="/fleet" className="text-gray-700 hover:text-red-600">Fleet</Link>
        <Link to="/pricing" className="text-gray-700 hover:text-red-600">Pricing</Link>
        <Link to="/reviews" className="text-gray-700 hover:text-red-600">Reviews</Link>
        <Link to="/book" className="text-gray-700 hover:text-red-600">Book Now</Link>
      </div>

      {/* Right side */}
      <div className="hidden md:flex items-center space-x-6">
        <a href="tel:+15551234567" className="flex items-center text-gray-700 hover:text-red-600">
          <Phone className="w-5 h-5 mr-2 text-red-600" />
          +1 (555) 123-4567
        </a>
        <button className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700">
          Reserve Now
        </button>
      </div>

      {/* Mobile hamburger */}
      <button 
        className="md:hidden text-gray-700" 
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile  */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col items-start px-6 py-4 space-y-4 md:hidden">
          <Link to="/fleet" className="text-gray-700 hover:text-red-600" onClick={() => setIsOpen(false)}>Fleet</Link>
          <Link to="/pricing" className="text-gray-700 hover:text-red-600" onClick={() => setIsOpen(false)}>Pricing</Link>
          <Link to="/reviews" className="text-gray-700 hover:text-red-600" onClick={() => setIsOpen(false)}>Reviews</Link>
          <Link to="/book" className="text-gray-700 hover:text-red-600" onClick={() => setIsOpen(false)}>BookNow</Link>
          <a href="tel:+15551234567" className="flex items-center text-gray-700 hover:text-red-600">
            <Phone className="w-5 h-5 mr-2 text-red-600" />
            +1 (555) 123-4567
          </a>
          <button className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 w-full">
          <Link to="/book">
            Reserve Now
            </Link>
          </button>
        </div>
      )}
    </nav>
  );
}
