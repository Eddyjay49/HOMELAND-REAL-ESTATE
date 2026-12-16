// Cart.jsx
// Import property data.
import properties from "../data/Properties";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  // Access/remove the selected properties from the shared CartContext.
  const { cartItems, removeFromCart } = useContext(CartContext);

  // Go through all the properties and check if a property exists in the cartItems, then add it to selecteded properties
  const selectedProperties = properties.filter((property) =>
    cartItems.includes(property.id),
  );

  // const property = properties[0];

  return (
    <section className="w-full bg-[#F8FAFC] px-3 py-12 sm:px-6 sm:py-16">
      <div className="max-w-7xl mx-auto">
        {/* Cart page heading */}
        <div className="mb-10  bg-[#172554] w-full p-10 rounded-xl">
          <p className="text-sm font-semibold text-[#D4A373] mb-2">
            YOUR SELECTION
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#ffff]">
            Your Cart
          </h1>

          <p className="text-[#eef0f3] mt-3">
            Review the properties you have selected.
          </p>
        </div>

        {/* Empty cart section */}
        {/* if there is no item in the cart, show this section */}
        {cartItems.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm p-8 sm:p-12 text-center mb-10">
            <h2 className="text-xl sm:text-2xl font-bold text-[#172554] mb-3">
              Your Cart is Empty
            </h2>

            <p className="text-[#64748B] mb-6">
              You haven't added any properties to your cart yet.
            </p>

            {/* Explore properties button */}
            <Link
              to="/properties"
              className="inline-block bg-[#2563EB] text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
            >
              Explore Properties
            </Link>
          </div>
        )}

        {/* Populated cart section */}
        {/* If an item added to the cart, let this section showcase */}
        {cartItems.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Selected properties */}
            <div className="md:col-span-2 bg-white border border-[#E2E8F0] rounded-xl shadow-sm p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[#172554] mb-5">
                Selected Properties
              </h2>

              {/* Property card */}
              {selectedProperties.map((property) => (
                <div
                  key={property.id}
                  className="border border-[#E2E8F0] rounded-xl p-4 sm:p-5"
                >
                  <div className="flex flex-row gap-4 sm:gap-6">
                    {/* Property image */}
                    <div className="w-42 h-40 sm:w-52 sm:h-50 shrink-0">
                      {/* <div className="w-24 h-24 sm:w-36 sm:h-36 shrink-0 flex-1"> */}
                      <img
                        src={property.image}
                        alt={property.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>

                    {/* Property information */}
                    <div className="flex-1">
                      <div>
                        <p className="text-sm text-[#2563EB] font-medium mb-1">
                          {property.location}
                        </p>

                        <h3 className="text-lg sm:text-xl font-bold text-[#172554]">
                          {property.name}
                        </h3>

                        <p className="text-[#64748B] text-sm mt-1">
                          {property.description}
                        </p>
                      </div>

                      {/* Property price and remove button */}
                      <div className="flex flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 mt-5">
                        <p className=" text-sm sm:text-lg font-bold text-[#172554]">
                          ₦{property.price.toLocaleString("en-NG")}
                        </p>

                        <button
                          onClick={() => removeFromCart(property.id)}
                          className="text-sm font-semibold text-red-600 hover:text-red-800 transition-colors text-left cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* back to properties */}
              <Link
                to="/properties"
                className="inline-flex items-center gap-2 text-[#2563EB]  border border-[#2563EB] rounded-2xl px-6 py-3 font-semibold hover:text-blue-800 transition-colors mt-6"
              >
                ← Properies
              </Link>
            </div>

            {/* Order summary */}
            <div className="md:col-span-1 bg-white border border-[#E2E8F0] rounded-xl shadow-sm p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[#172554] mb-5">
                Order Summary
              </h2>

              {/* Number of selected properties */}
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                <p className="text-[#64748B] text-sm">Selected Properties</p>

                <p className="font-semibold text-[#172554]">
                  {cartItems.length}
                  {cartItems.length === 1 ? "Property" : "Properties"}
                </p>
              </div>

              {/* Total property price */}
              <div className="flex items-center justify-between py-4 border-b border-[#E2E8F0]">
                <p className="text-[#64748B] text-sm">Total</p>

                <p className="text-lg font-bold text-[#172554]">
                  {" "}
                  ₦
                  {selectedProperties
                    .reduce((total, property) => total + property.price, 0)
                    .toLocaleString("en-NG")}
                </p>
              </div>

              {/* Proceed to checkout button */}
              <Link
                to="/checkout"
                className="block w-full text-center bg-[#2563EB] text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors mt-14"
              >
                Proceed to Checkout ➝
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Cart;
