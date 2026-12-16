/*
  PropertyDetails.jsx

  Displays detailed information about a selected property.
  The property ID is retrieved from the URL and used to find
  the matching property in the Properties.js data file.
*/

// Import useParams to retrieve the property ID from the URL.
import { useParams } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

// Import the property data.
import properties from "../data/Properties";

function PropertyDetails() {
  // Retrieve the property ID from the URL.
  const { id } = useParams();

  // Access the shared cart items and the function for adding properties to the cart.
  const { cartItems, addToCart } = useContext(CartContext);
  console.log(cartItems);
  // Find the property that matches the URL ID.
  const property = properties.find((item) => item.id === Number(id));

  // Handle an invalid property ID.
  if (!property) {
    return (
      <section className="min-h-[60vh] flex items-center justify-center bg-[#F8FAFC] px-4">
        <h2 className="text-xl sm:text-2xl font-bold text-[#172554]">
          Property not found!
        </h2>
      </section>
    );
  }

  return (
    // Main property details section.
    <section className="w-full bg-[#F8FAFC] px-3 pt-5 pb-10 sm:px-6 sm:pt-8 sm:pb-14">
      <div className="max-w-6xl mx-auto">
        {/* Main property image */}
        <div className="w-full overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg">
          <img
            src={property.image}
            alt={property.name}
            className="w-full h-65 sm:h-95 md:h-120 object-cover"
          />
        </div>

        {/* Property information card */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-md border border-slate-100 p-5 sm:p-8 md:p-10 mt-6">
          {/* Back to properties link */}
          <Link
            to="/properties"
            className="inline-flex items-center gap-2  text-xs text-[#2563EB]  border border-[#2563EB] rounded-2xl p-3 font-semibold hover:text-blue-800 transition-colors mb-6"
          >
            ← Back to properties
          </Link>
          {/* Property type */}
          <div className="mb-4">
            <span className="inline-block bg-blue-50 text-[#2563EB] text-xs sm:text-sm font-semibold px-8 py-4 rounded-xl">
              {property.type}
            </span>
          </div>

          {/* Property name */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#172554]">
            {property.name}
          </h1>

          {/* Property price */}
          <p className="text-2xl sm:text-3xl font-bold text-[#2563EB] mt-3">
            ₦{property.price.toLocaleString("en-NG")}
          </p>

          {/* Property location */}
          <p className="text-sm sm:text-base text-[#64748B] mt-3">
            {property.location}
          </p>

          {/* Short property description */}
          <p className="text-[#64748B] text-sm sm:text-base leading-7 mt-6">
            {property.description}
          </p>

          {/* Specifications arranged in two columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
            {/* Bedrooms - hidden for land */}
            {property.type !== "Land" && (
              <div className="bg-[#F8FAFC] p-4 rounded-xl">
                <p className="font-semibold text-[#172554] mt-1">
                  {property.bedrooms} Bedrooms
                </p>
              </div>
            )}

            {/* Bathrooms - hidden for land */}
            {property.type !== "Land" && (
              <div className="bg-[#F8FAFC] p-4 rounded-xl">
                <p className="font-semibold text-[#172554] mt-1">
                  {property.bathrooms} Bathrooms
                </p>
              </div>
            )}

            {/* Property area */}
            <div className="bg-[#F8FAFC] p-4 rounded-xl">
              <p className="font-semibold text-[#172554] mt-1">
                {property.area}
              </p>
            </div>

            {/* Parking information */}
            <div className="bg-[#F8FAFC] p-4 rounded-xl">
              <p className="font-semibold text-[#172554] mt-1">
                {property.parking} Parking spaces
              </p>
            </div>

            {/* Security information */}
            <div className="bg-[#F8FAFC] p-4 rounded-xl sm:col-span-2">
              <p className="font-semibold text-[#172554] mt-1">
                {property.security}
              </p>
            </div>
          </div>

          {/* Add to Cart button - functionality will be connected later */}
          <button
            onClick={() => addToCart(property)}
            className="w-full bg-[#2563EB] text-white font-semibold py-4 rounded-xl mt-8 hover:bg-blue-800 transition duration-300 cursor-pointer shadow-md"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default PropertyDetails;
