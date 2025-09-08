import React, { useState } from "react";
import { Phone, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  //Smooth Scrolling
  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };
//


  return (
    <nav className="relative w-full flex items-center justify-between px-6 py-4 shadow-sm bg-white">
     
      <div className="text-2xl font-bold">
        <a href="/#" onClick={(e) => handleSmoothScroll(e, "home")}>
          <span className="text-red-600">LUXE</span>
          <span className="text-gray-900">DRIVE</span>
        </a>
      </div>

      {/* Desktop  */}
      <div className="hidden md:flex items-center space-x-8">
        <a
          href="#fleet"
          className="text-gray-700 hover:text-red-600"
          onClick={(e) => handleSmoothScroll(e, "fleet")}
        >
          FLEET
        </a>
        <a
          href="#pricing"
          className="text-gray-700 hover:text-red-600"
          onClick={(e) => handleSmoothScroll(e, "pricing")}
        >
          PRICING
        </a>
        <a
          href="#reviews"
          className="text-gray-700 hover:text-red-600"
          onClick={(e) => handleSmoothScroll(e, "reviews")}
        >
          REVIEWS
        </a>
        <a
          href="#book-now"
          className="text-gray-700 hover:text-red-600"
          onClick={(e) => handleSmoothScroll(e, "book-now")}
        >
          BOOKNOW
        </a>
      </div>

      <div className="hidden md:flex items-center space-x-6">
        <a
          href="tel:+15551234567"
          className="flex items-center text-gray-700 hover:text-red-600"
        >
          <Phone className="w-5 h-5 mr-2 text-red-600" />
          +1 (555) 123-4567
        </a>
        <button className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700">
          <a
            href="#book-now"
            onClick={(e) => handleSmoothScroll(e, "book-now")}
          >
              RESERVE NOW
          </a>
        </button>
      </div>

      {/* Hamburger  (mobile) */}
      <button
        className="md:hidden text-gray-700 z-50"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile menu */}
      <div
        className={`absolute top-16 left-0 w-full bg-white shadow-md flex flex-col items-start px-6 py-4 space-y-4 md:hidden transition-all duration-300 z-40 ${
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-5 pointer-events-none"
        }`}
      >
        <a
          href="#fleet"
          className="text-gray-700 hover:text-red-600"
          onClick={(e) => handleSmoothScroll(e, "fleet")}
        >
          FLEET
        </a>
        <a
          href="#pricing"
          className="text-gray-700 hover:text-red-600"
          onClick={(e) => handleSmoothScroll(e, "pricing")}
        >
          PRICING
        </a>
        <a
          href="#reviews"
          className="text-gray-700 hover:text-red-600"
          onClick={(e) => handleSmoothScroll(e, "reviews")}
        >
          REVIEWS
        </a>
        <a
          href="#book-now"
          className="text-gray-700 hover:text-red-600"
          onClick={(e) => handleSmoothScroll(e, "book-now")}
        >
          BOOKNOW
        </a>
        <a
          href="tel:+15551234567"
          className="flex items-center text-gray-700 hover:text-red-600"
        >
          <Phone className="w-5 h-5 mr-2 text-red-600" />
          +1 (555) 123-4567
        </a>
        <button className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 w-full">
          <a
            href="#book-now"
            onClick={(e) => handleSmoothScroll(e, "book-now")}
          >
            RESERVE NOW
          </a>
        </button>
      </div>
    </nav>
  );
}
