import { useState } from "react";
import properties from "../data/Properties";

function SearchProperty() {
  // Get unique cities from properties data
  const cities = [...new Set(properties.map((property) => property.city))];

  // State variables for selected filters
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedPrice, setSelectedPrice] = useState("");

  return (
    <>
      {/* property search  */}
      <section className="w-full py-10 px-3 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#172554]">
              Find Your Perfect Property
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-[#64748B] mt-3">
              Search through our collection of exceptional properties.
            </p>
          </div>

          {/* Search container*/}
          <div className="bg-white shadow-lg rounded-2xl p-4 sm:p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 items-end">
            {/* Location Input */}
            <div className="mb-2">
              <label className="block text-sm sm:text-base md:text-lg font-semibold text-[#172554] mb-2">
                Location
              </label>

              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm sm:text-base md:text-lg outline-none focus:border-blue-600"
              >
                <option value="">Select a city</option>

                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
            {/* Property Type Input */}
            <div className="mb-2">
              <label className="block text-sm sm:text-base font-semibold text-[#172554] mb-2">
                Property Type
              </label>

              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:border-blue-600"
              >
                <option value="">Select property type</option>
                <option value="house">House</option>
                <option value="apartment">Apartment</option>
                <option value="land">Land</option>
                <option value="duplex">Duplex</option>
              </select>
            </div>
            {/* Price Range Input */}
            <div className="mb-2">
              <label className="block text-sm sm:text-base font-semibold text-[#172554] mb-2">
                Price Range
              </label>

              <select
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:border-blue-600"
              >
                <option value="">Select price range</option>
                <option value="0-20000000">Below ₦20 Million</option>
                <option value="20000000-50000000">₦20M - ₦50M</option>
                <option value="50000000-100000000">₦50 - ₦100M</option>
                <option value="100000000-200000000">₦100M - ₦200M</option>
                <option value="200000000+">Above ₦200 Million</option>
              </select>
            </div>
            <button
              type="button"
              className=" w-full mb-2 bg-[#2563EB] text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition duration-300 cursor-pointer"
            >
              Search Properties
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default SearchProperty;
