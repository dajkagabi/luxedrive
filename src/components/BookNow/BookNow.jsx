import React from "react";
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaPen,
} from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";

const BookNow = () => {
  const vehicleTypes = [
    "Sedan",
    "SUV",
    "Luxury Sedan",
    "Luxury SUV",
    "Sports Car",
    "Supercar",
  ];

  const generateTimes = () => {
    const times = [];
    for (let h = 0; h < 24; h++) {
      for (let m = 0; m < 60; m += 30) {
        const hour = h.toString().padStart(2, "0");
        const minute = m.toString().padStart(2, "0");
        times.push(`${hour}:${minute}`);
      }
    }
    times.push("24:00");
    return times;
  };

  const pickupTimes = generateTimes();

  return (
    <div className="bg-gray-100 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
            Reserve Your <span className="text-red-600">Experience</span>
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Begin your luxury journey today. Our concierge team will ensure
            every detail is perfect.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 sm:p-12 md:flex md:space-x-8">
          <div className="flex-1 mb-8 md:mb-0">
            <h3 className="text-2xl font-semibold text-gray-800 flex items-center mb-6">
              <FaCalendarAlt className="mr-3 text-red-600" />
              Booking Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700">
                  Pickup Date
                </label>
                <input
                  type="date"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
                />
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700">
                  Return Date
                </label>
                <input
                  type="date"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
                />
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700">
                  Pickup Time
                </label>
                <input
                  type="text"
                  list="pickupTimes"
                  placeholder="Select time"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
                />
                <datalist id="pickupTimes">
                  {pickupTimes.map((time) => (
                    <option key={time} value={time} />
                  ))}
                </datalist>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700">
                  Vehicle Type
                </label>
                <select className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
                  <option value="">Select vehicle</option>
                  {vehicleTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className=" text-sm font-medium text-gray-700 flex items-center">
                <FaMapMarkerAlt className="mr-2 text-red-600" />
                Pickup Location
              </label>
              <input
                type="text"
                placeholder="Enter pickup address"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
              />
            </div>
          </div>

          <div className="flex-1 md:border-l md:border-gray-200 md:pl-8">
            <h3 className="text-2xl font-semibold text-gray-800 flex items-center mb-6">
              <FaUser className="mr-3 text-red-600" />
              Personal Information
            </h3>
            {/* Name fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  First Name
                </label>
                <input
                  type="text"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Last Name
                </label>
                <input
                  type="text"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
                />
              </div>
            </div>
            {/* Email Address */}
            <div className="mt-4">
              <label className=" text-sm font-medium text-gray-700 flex items-center">
                <FaEnvelope className="mr-2 text-red-600" />
                Email Address
              </label>
              <input
                type="email"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
              />
            </div>
            {/* Phone Number */}
            <div className="mt-4">
              <label className=" text-sm font-medium text-gray-700 flex items-center">
                <FaPhone className="mr-2 text-red-600" />
                Phone Number
              </label>
              <input
                type="tel"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
              />
            </div>
            {/* Special Requests */}
            <div className="mt-4">
              <label className=" text-sm font-medium text-gray-700 flex items-center">
                <FaPen className="mr-2 text-red-600" />
                Special Requests
              </label>
              <textarea
                rows="3"
                placeholder="Any special requirements or preferences..."
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
              ></textarea>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <button className="flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
            Complete Reservation
           
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookNow;
