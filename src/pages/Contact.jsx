/*
  Contact.jsx

  Provides visitors with ways to get in touch with HOMELAND.
  The page will include an introduction, contact information
  and a contact form.
*/

// Import outline icons for the contact information cards.
import { FiHome, FiFacebook, FiPhone, FiLinkedin } from "react-icons/fi";

// Import the WhatsApp brand icon.
import { FaWhatsapp } from "react-icons/fa";
import ContactForm from "../components/ContactForm";

// CONTACT INFORMATION
function Contact() {
  return (
    <>
      {/* Contact page introduction */}
      <section className="w-full bg-[#F8FAFC] px-3 py-12 sm:px-6 sm:py-16">
        <div className="max-w-7xl mx-auto">
          {/* Introduction content */}
          <div className="text-center max-w-3xl mx-auto">
            {/* Small introductory label */}
            <p className="text-sm sm:text-base font-semibold text-[#2563EB] mb-3">
              GET IN TOUCH
            </p>

            {/* Main heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#172554]">
              Contact HOMELAND
            </h1>

            {/* Introduction paragraph */}
            <p className="text-sm sm:text-base md:text-lg text-[#64748B] leading-7 mt-5">
              Have questions or need assistance with your property search? We'd
              love to hear from you. Get in touch with our team and let us help
              you find your ideal property.
            </p>
          </div>
        </div>
      </section>

      {/* Contact information section */}
      <section className="w-full bg-white px-3 py-12 sm:px-6 sm:py-16">
        <div className="max-w-7xl mx-auto">
          {/* Six contact information cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {/* Head Office card */}
            <div className="bg-white border border-[#DCE7F1] rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-[#2563EB] transition duration-300">
              {/* Office icon */}
              <div className="w-12 h-12 bg-[#2563EB] rounded-xl flex items-center justify-center">
                <FiHome className="text-2xl text-white" />
              </div>

              {/* Office information */}
              <h3 className="text-lg font-bold text-[#172554] mt-4">
                Head Office
              </h3>

              <p className="text-sm text-[#64748B] mt-3">
                No. 7 Ibe street, destiney layout, Emene Enugu.
              </p>
              {/* Gold decorative line */}
              <div className="w-11 h-1 bg-[#D4A373] rounded-full mt-3"></div>
            </div>

            {/* Branch Office card */}
            <div className="bg-white border border-[#DCE7F1] rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-[#2563EB] transition duration-300">
              {/* Office icon */}
              <div className="w-12 h-12 bg-[#2563EB] rounded-xl flex items-center justify-center">
                <FiHome className="text-2xl text-white" />
              </div>

              {/* Office information */}
              <h3 className="text-lg font-bold text-[#172554] mt-4">
                Branch Office
              </h3>
              <p className="text-sm text-[#64748B] mt-3">
                No. 2 Nweke close, opposite Eddyjay Tech, Emene, Enugu.
              </p>
              {/* Gold decorative line */}
              <div className="w-11 h-1 bg-[#D4A373] rounded-full mt-3"></div>
            </div>

            {/* Facebook card */}
            <div className="bg-white border border-[#DCE7F1] rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-[#2563EB] transition duration-300">
              {/* Facebook icon */}
              <div className="w-12 h-12 bg-[#2563EB] rounded-xl flex items-center justify-center">
                <FiFacebook className="text-2xl text-white" />
              </div>
              {/* Facebook information */}
              <h3 className="text-lg font-bold text-[#172554] mt-4">
                Facebook
              </h3>
              <a
                href="https://www.facebook.com/jerry.c.eze.nwaba"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-[#64748B] mt-3 inline-block hover:text-[#2563EB] hover:underline transition"
              >
                Connect with us
              </a>
              {/* Gold decorative line */}
              <div className="w-11 h-1 bg-[#D4A373] rounded-full mt-3"></div>
            </div>

            {/* WhatsApp card */}
            <div className="bg-white border border-[#DCE7F1] rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-[#2563EB] transition duration-300">
              {/* WhatsApp icon */}
              <div className="w-12 h-12 bg-[#2563EB] rounded-xl flex items-center justify-center">
                <FaWhatsapp className="text-2xl text-white" />
              </div>
              {/* WhatsApp information */}
              <h3 className="text-lg font-bold text-[#172554] mt-4">
                WhatsApp
              </h3>
              <a
                href="https://wa.me/2348062574649"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-[#64748B] mt-3 inline-block hover:text-[#2563EB] hover:underline transition"
              >
                Chat with our team
              </a>
              {/* Gold decorative line */}
              <div className="w-11 h-1 bg-[#D4A373] rounded-full mt-3"></div>
            </div>

            {/* Phone card */}
            <div className="bg-white border border-[#DCE7F1] rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-[#2563EB] transition duration-300">
              {/* Phone icon */}
              <div className="w-12 h-12 bg-[#2563EB] rounded-xl flex items-center justify-center">
                <FiPhone className="text-2xl text-white" />
              </div>
              {/* Phone information */}
              <h3 className="text-lg font-bold text-[#172554] mt-4">Phone</h3>
              <p className="text-sm text-[#64748B] mt-3">+234 806 2574 649 </p>
              {/* Gold decorative line */}
              <div className="w-11 h-1 bg-[#D4A373] rounded-full mt-3"></div>
            </div>

            {/* LinkedIn card */}
            <div className="bg-white border border-[#DCE7F1] rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-[#2563EB] transition duration-300">
              {/* LinkedIn icon */}
              <div className="w-12 h-12 bg-[#2563EB] rounded-xl flex items-center justify-center">
                <FiLinkedin className="text-2xl text-white" />
              </div>
              {/* LinkedIn information */}
              <h3 className="text-lg font-bold text-[#172554] mt-4">
                LinkedIn
              </h3>
              <a
                href="https://www.linkedin.com/company/nwaba-jc-eze"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-[#64748B] mt-3 inline-block hover:text-[#2563EB] hover:underline transition"
              >
                Connect with us professionally
              </a>
              {/* Gold decorative line */}
              <div className="w-11 h-1 bg-[#D4A373] rounded-full mt-3"></div>
            </div>
          </div>
        </div>
      </section>
      <ContactForm />
    </>
  );
}

export default Contact;
