// Checkout.jsx

// Import Link from React Router.
import { Link } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import properties from "../data/Properties";
import { CartContext } from "../context/CartContext";

function Checkout() {
  // State variables for buyer information
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  // State variable to track order submission
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  // Scroll to the top after order submission.
  useEffect(() => {
    if (orderSubmitted) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [orderSubmitted]);

  // Access/clear the selected properties from the shared CartContext.
  const { cartItems, clearCart } = useContext(CartContext);

  // function that handles checkout submittion form
  function handleSubmit(e) {
    // prevents the defualt behaviour
    e.preventDefault();

    // prevent submission if cart is empty
    if (cartItems.length === 0) {
      return;
    }

    //clear all selected properties in the cart
    clearCart();

    // display submission information
    setOrderSubmitted(true);
  }

  // Go through all the properties and check if a property exists in the cartItems, then add it to selecteded properties
  const selectedProperties = properties.filter((property) =>
    cartItems.includes(property.id),
  );

  return (
    <section className="w-full bg-[#F8FAFC] px-3 py-12 sm:px-6 sm:py-16">
      <div className="max-w-7xl mx-auto">
        {/* Checkout page heading */}
        <div className="mb-6 bg-[#172554] w-full p-8 sm:p-10 rounded-xl">
          <p className="text-sm font-semibold text-[#D4A373] mb-2">
            COMPLETE YOUR ORDER
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Checkout
          </h1>

          <p className="text-[#eef0f3] mt-3">
            Review your order and provide your details to proceed.
          </p>
        </div>

        {/* Conditional rendering */}
        {orderSubmitted ? (
          /* Order confirmation */
          <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-sm p-8 sm:p-12 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <span className="text-3xl text-green-600">✓</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#172554]">
              Order Submitted Successfully!
            </h2>

            <p className="text-[#64748B] mt-4 max-w-2xl mx-auto">
              Your property order has been submitted successfully. A HOMELAND
              representative will contact you shortly to discuss the next steps.
            </p>

            <Link
              to="/properties"
              className="inline-block bg-[#2563EB] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#172554] transition-colors mt-7"
            >
              Explore More Properties
            </Link>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-sm p-8 sm:p-12 text-center">
            <h2 className="text-2xl font-bold text-[#172554]">
              Your Cart is Empty
            </h2>

            <p className="text-[#64748B] mt-3">
              Please select a property before proceeding to checkout.
            </p>

            <Link
              to="/properties"
              className="inline-block bg-[#2563EB] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#172554] transition-colors mt-7"
            >
              Explore Properties
            </Link>
          </div>
        ) : (
          <>
            {/* Back to Cart link */}
            <Link
              to="/cart"
              className="inline-flex items-center gap-2 text-[#2563EB]  border border-[#2563EB] rounded-2xl p-3 font-semibold hover:text-blue-800 transition-colors mb-6"
            >
              ← Back to Cart
            </Link>

            {/*Checkout content grid*/}
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {/* Billing information */}
              <div className="lg:col-span-2 bg-white border border-[#E2E8F0] rounded-xl shadow-sm p-6 sm:p-8">
                <h2 className="text-xl font-bold text-[#172554] mb-2">
                  Buyer Information
                </h2>

                <p className="text-sm text-[#64748B] mb-6">
                  Please provide your contact details so our team can process
                  your property order.
                </p>

                {/* Billing form fields */}
                <div className="space-y-4">
                  {/* Full name */}
                  <div>
                    <label className="block text-sm font-medium text-[#172554] mb-2">
                      Full Name
                    </label>

                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      placeholder="Enter your full name"
                      className="w-full border border-[#E2E8F0] rounded-lg px-4 py-2 outline-none focus:border-[#2563EB] transition-colors"
                    />
                  </div>

                  {/* Email address */}
                  <div>
                    <label className="block text-sm font-medium text-[#172554] mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="Enter your email address"
                      className="w-full border border-[#E2E8F0] rounded-lg px-4 py-2 outline-none focus:border-[#2563EB] transition-colors"
                    />
                  </div>

                  {/* Phone number */}
                  <div>
                    <label className="block text-sm font-medium text-[#172554] mb-2">
                      Phone Number
                    </label>

                    <input
                      value={phone}
                      required
                      onChange={(event) => setPhone(event.target.value)}
                      type="tel"
                      placeholder="Enter your phone number"
                      className="w-full border border-[#E2E8F0] rounded-lg px-4 py-2 outline-none focus:border-[#2563EB] transition-colors"
                    />
                  </div>

                  {/* Residential address */}
                  <div>
                    <label className="block text-sm font-medium text-[#172554] mb-2">
                      Residential Address
                    </label>

                    <textarea
                      rows="3"
                      required
                      value={address}
                      onChange={(event) => setAddress(event.target.value)}
                      placeholder="Enter your residential address"
                      className="w-full border border-[#E2E8F0] rounded-lg px-4 py-2 outline-none focus:border-[#2563EB] transition-colors resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Order summary */}
              <div className="lg:col-span-1 bg-white border border-[#E2E8F0] rounded-xl shadow-sm p-6 sm:p-8">
                <h2 className="text-xl font-bold text-[#172554] mb-5">
                  Checkout Summary
                </h2>

                <p className="text-sm text-[#64748B] mb-5">
                  {cartItems.length}{" "}
                  {cartItems.length === 1 ? "Property" : "Properties"} selected
                </p>

                {/* Selected property */}
                <div className="pb-5">
                  {/* Property image and information */}
                  {selectedProperties.map((property) => (
                    <div key={property.id} className="flex gap-4 mb-2">
                      <img
                        src={property.image}
                        alt={property.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />

                      <div className="flex-1">
                        <h3 className="text-sm font-bold text-[#172554]">
                          {property.name}
                        </h3>

                        <p className="text-xs text-[#64748B] mt-1">
                          {property.location}
                        </p>

                        <p className="text-sm font-semibold text-[#2563EB] mt-2">
                          ₦{property.price.toLocaleString("en-NG")}
                        </p>
                      </div>
                    </div>
                  ))}

                  {/* Order total */}
                  <div className="flex items-center justify-between py-5 mb-2">
                    <p className="text-sm font-medium text-[#64748B]">
                      Total Amount
                    </p>

                    <p className="text-lg font-bold text-[#172554]">
                      ₦
                      {selectedProperties
                        .reduce((total, property) => total + property.price, 0)
                        .toLocaleString("en-NG")}
                    </p>
                  </div>

                  {/* Proceed to payment button */}
                  <button
                    type="submit"
                    className="w-full bg-[#2563EB] text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors cursor-pointer"
                  >
                    Submit Property Order
                  </button>
                </div>
              </div>
            </form>
          </>
        )}
      </div>
    </section>
  );
}

export default Checkout;
