/*
  Properties.jsx

  Displays all available properties on HOMELAND.
  Reuses SearchProperties for property searches and filtering.
*/
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

// Import the search component.
// Import property data.
import properties from "../data/Properties";

function Properties() {
  // Access the shared cart items and the function for adding properties to the cart.
  const { cartItems, addToCart } = useContext(CartContext);
  console.log(cartItems);
  return (
    <section className="w-full bg-[#F8FAFC] px-3 py-10 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Page heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#172554]">
            Explore Properties
          </h1>

          <p className="text-sm sm:text-base text-[#64748B] mt-4">
            Discover exceptional properties and find a place you'll love to call
            home with HOMELAND.
          </p>
        </div>

        {/* Property listings grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >
              {/* Property image */}
              <img
                src={property.image}
                alt={property.name}
                className="w-full h-56 object-cover"
              />

              {/* Property information */}
              <div className="p-5">
                {/* Property name */}
                <h3 className="text-lg sm:text-xl font-bold text-[#172554]">
                  {property.name}
                </h3>

                {/* Property price */}
                <p className="text-lg sm:text-xl font-bold text-[#2563EB] mt-2">
                  ₦{property.price.toLocaleString("en-NG")}
                </p>

                {/* Property location */}
                <p className="text-sm text-[#64748B] mt-1">
                  {property.location}
                </p>

                {/* Property action buttons */}
                <div className="flex flex-col gap-3 mt-5">
                  {/* Navigate to property details */}
                  <Link
                    to={`/properties/${property.id}`}
                    className="w-full text-center bg-[#172554] text-white font-semibold py-3 rounded-xl hover:bg-blue-900 transition duration-300"
                  >
                    View Details
                  </Link>

                  <button
                    onClick={() => addToCart(property)}
                    type="button"
                    className="w-full bg-[#2563EB] text-white font-semibold py-3 rounded-xl hover:bg-blue-800 transition duration-300 cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Properties;
