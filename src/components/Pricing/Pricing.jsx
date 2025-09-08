import React from "react";
import { FaStar, FaCrown, FaBolt, FaCheck } from "react-icons/fa";

const Pricing = () => {
  const plans = [
    {
      name: "Essential",
      price: "$299",
      per: "per day",
      features: [
        "Premium sedan selection",
        "Basic insurance coverage",
        "24/7 customer support",
        "Free delivery within city",
        "Professional chauffeur available",
      ],
      isPopular: false,
    },
    {
      name: "Prestige",
      price: "$599",
      per: "per day",
      features: [
        "Luxury & sports car access",
        "Comprehensive insurance",
        "Priority customer support",
        "Free delivery anywhere",
        "Dedicated concierge service",
        "Airport pickup/drop-off",
      ],
      isPopular: true,
    },
    {
      name: "Elite",
      price: "$1,299",
      per: "per day",
      features: [
        "Exclusive supercar collection",
        "Full premium insurance",
        "VIP support & concierge",
        "Unlimited delivery radius",
        "Personal driving instructor",
        "Track day experiences",
        "White-glove service",
      ],
      isPopular: false,
    },
  ];

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
            Choose Your <span className="text-red-600">Experience</span>
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Select the perfect tier that matches your luxury expectations. Each
            package is designed <br className="hidden md:inline" /> to deliver
            unparalleled service.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-lg shadow-md p-8 ${
                plan.isPopular
                  ? "border-2 border-red-600"
                  : "border border-gray-200"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 px-4 py-1 text-xs font-semibold tracking-wide uppercase text-white bg-red-600 rounded-full shadow-md">
                  Most Popular
                </div>
              )}
              <div className="flex justify-center mb-6">
                {plan.name === "Essential" && (
                  <FaStar size={32} color="#f5f523" />
                )}
                {plan.name === "Prestige" && (
                  <FaCrown size={32} color="#f5f523" />
                )}
                {plan.name === "Elite" && <FaBolt size={32} color="#ffd700" />}
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-semibold text-gray-900">
                  {plan.name}
                </h3>
                <div className="mt-2 text-red-600 font-bold text-4xl">
                  {plan.price}
                  <span className="text-base text-gray-500 font-normal ml-2">
                    {plan.per}
                  </span>
                </div>
              </div>

              <ul role="list" className="mt-8 space-y-4 text-gray-600">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <FaCheck
                      size={16}
                      className="text-red-500 mr-2 flex-shrink-0"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <a
                  href="#"
                  className={`w-full flex items-center justify-center px-6 py-3 border border-transparent rounded-md text-base font-medium ${
                    plan.isPopular
                      ? "text-white bg-red-600 hover:bg-red-700"
                      : "text-gray-900 bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  Choose {plan.name}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
