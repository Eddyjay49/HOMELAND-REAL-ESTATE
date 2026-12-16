// Footer.jsx

// Import Link for navigation between HOMELAND pages.
import { Link } from "react-router-dom";

function Footer() {
  return (
    <>
      <footer className="w-full bg-[#172554] text-[#F8FAFC] mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          {/* Footer navigation and services */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Brand section */}
            <div>
              <Link
                to="/"
                className="text-2xl font-bold tracking-wide text-white"
              >
                HOME<span className="text-[#D4A373]">LAND</span>
              </Link>

              <p className="text-sm text-slate-300 leading-7 mt-4 max-w-sm">
                Discover exceptional properties <br /> and find a place you'll
                love to call <br /> home. At HOMELAND, we make <br /> finding
                your dream property a <br /> seamless experience.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-5">
                Quick Links
              </h3>

              <ul className="space-y-3">
                <li>
                  <Link
                    to="/"
                    className="text-sm text-slate-300 hover:text-[#D4A373] transition"
                  >
                    Home
                  </Link>
                </li>

                <li>
                  <Link
                    to="/properties"
                    className="text-sm text-slate-300 hover:text-[#D4A373] transition"
                  >
                    Properties
                  </Link>
                </li>

                <li>
                  <Link
                    to="/about"
                    className="text-sm text-slate-300 hover:text-[#D4A373] transition"
                  >
                    About Us
                  </Link>
                </li>

                <li>
                  <Link
                    to="/services"
                    className="text-sm text-slate-300 hover:text-[#D4A373] transition"
                  >
                    Our Services
                  </Link>
                </li>

                <li>
                  <Link
                    to="/contact"
                    className="text-sm text-slate-300 hover:text-[#D4A373] transition"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Our Services */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-5">
                Our Services
              </h3>

              <ul className="space-y-3">
                <li className="text-sm text-slate-300">Property Sales</li>

                <li className="text-sm text-slate-300">Property Management</li>

                <li className="text-sm text-slate-300">
                  Property Consultation
                </li>

                <li className="text-sm text-slate-300">
                  Real Estate Investment
                </li>
              </ul>
            </div>

            {/* Contact Information */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-5">
                Get in Touch
              </h3>

              <div className="space-y-3 text-sm text-slate-300">
                <p>Email: nwabajceze@gmail.com</p>
                <p>Phone: +23480 625 74649</p>
                <p>Location: Enugu, Nigeria</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
      ;
    </>
  );
}

export default Footer;
