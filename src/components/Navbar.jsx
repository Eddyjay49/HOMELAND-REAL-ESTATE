import { useState } from "react";
import { FaBars, FaTimes, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  // useState for opening and closing the menu
  const [menuOpen, setMenuOpen] = useState(false);

  // Access, showcase the current selected properties from the shared CartContext.
  const { cartItems } = useContext(CartContext);

  function closeMenu() {
    setMenuOpen(false);
  }
  return (
    <>
      {/* nav links  both mobile and desktop*/}
      <nav className=" sticky top-0 z-50 w-full flex justify-between items-center px-10 py-5 bg-white shadow-md ">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-bold text-[#172554]">HOMELAND</h2>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <li className="hover:text-blue-600 transition duration-300 cursor-pointer">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-blue-600 transition duration-300 cursor-pointer">
            <Link to="properties">Properties</Link>
          </li>
          <li className="hover:text-blue-600 transition duration-300 cursor-pointer">
            <Link to="about">About</Link>
          </li>
          <li className="hover:text-blue-600 transition duration-300 cursor-pointer">
            <Link to="services">Services</Link>
          </li>
          <li className="hover:text-blue-600 transition duration-300 cursor-pointer">
            <Link to="contact">Contact</Link>
          </li>
        </ul>

        <div className="flex items-center gap-6">
          {/* the cart icon */}
          <Link to="/cart" className="relative text-2xl text-gray-700">
            <FaShoppingCart />
            <span className="absolute -top-2 -right-3 bg-blue-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {cartItems.length}
            </span>
          </Link>

          {/* hamburger menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl cursor-pointer hover:text-blue-600 transition duration-300 md:hidden"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* get started button. takes a user to the property page */}
        <Link
          to="/properties"
          className=" hidden md:block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition duration-300 cursor-pointer"
        >
          Get Started
        </Link>

        {/* mobile navigation */}
        {menuOpen && (
          <div className="absolute top-full left-0 w-64 bg-white shadow-md flex flex-col items-start gap-4 py-4 px-6 md:hidden">
            <ul className="flex flex-col items-start gap-6">
              <li>
                <Link to="/" onClick={closeMenu}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/properties" onClick={closeMenu}>
                  Properties
                </Link>
              </li>
              <li>
                <Link to="/about" onClick={closeMenu}>
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" onClick={closeMenu}>
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={closeMenu}>
                  Contact
                </Link>
              </li>
            </ul>

            <Link
              to="/properties"
              onClick={closeMenu}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition duration-300 cursor-pointer"
            >
              Get Started
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;
