// The amount of codes in the contact page @pages/Contact.jsx has become bulky and complex, the need to create this component and render it on the contact page.

import { useState } from "react";
import ContactSchema from "../validation/ContactSchema";
// Import EmailJS to send contact form messages.
import emailjs from "@emailjs/browser";

function ContactForm() {
  // Stores the information entered into the contact form.
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  // Stores validation errors for the contact form.
  const [errors, setErrors] = useState({});

  // Stores the success message after form submission.
  const [successMessage, setSuccessMessage] = useState("");

  // Stores errors that occur while sending the email.
  const [sendError, setSendError] = useState("");

  // function that handles contact form submission
  // Handles form validation and sends enquiries through EmailJS.
  const handleSubmit = async (e) => {
    // Prevent the browser's default form submission.
    e.preventDefault();

    // Clear previous messages and errors.
    setErrors({});
    setSuccessMessage("");
    setSendError("");

    try {
      // First, validate all form fields using Yup.
      await ContactSchema.validate(formData, {
        abortEarly: false,
      });

      try {
        // Send the validated form information through EmailJS.
        await emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          {
            fullName: formData.fullName,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
          },
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        );

        // Display success message after EmailJS accepts the email.
        setSuccessMessage("Message sent successfully!");

        // Clear the form after successful sending.
        setFormData({
          fullName: "",
          email: "",
          subject: "",
          message: "",
        });
      } catch (emailError) {
        // Handle errors that occur while sending the email.
        console.error("Email sending failed:", emailError);

        setSendError("Unable to send your message. Please try again.");
      }
    } catch (error) {
      // Collect all validation errors returned by Yup.
      const validationErrors = {};

      error.inner.forEach((item) => {
        validationErrors[item.path] = item.message;
      });

      // Display the validation errors.
      setErrors(validationErrors);
    }
  };
  return (
    <>
      {/* CONTACT FORM SUBMISSION */}
      <section className="w-full bg-[#F8FAFC] px-3 py-12 sm:px-6 sm:py-16">
        <div className="max-w-7xl mx-auto">
          {/* Two-column contact form layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left column - Introduction */}

            <div className="bg-[#172554] rounded-2xl p-6 sm:p-8 flex flex-col justify-center min-h-87.5">
              <p className="text-sm font-semibold text-[#D4A373] mb-4">
                LET'S TALK
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                We'd Love to Hear From You
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-7 mt-4">
                Have a question about a property? Our team is ready to assist
                you.
              </p>
              <p className="text-sm sm:text-base font-semibold text-white mt-4">
                Your next home could start with a message.
              </p>
            </div>

            {/* Right column - CONTACT FORM */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8">
              <h3 className="text-xl font-bold text-[#172554] mb-5 text-center sm:text-2xl">
                Send Us a Message
              </h3>

              {/* Display success message after form validation */}
              {successMessage && (
                <p className="bg-green-50 text-green-700 border border-green-200 rounded-xl px-4 py-3 text-sm mb-5">
                  {successMessage}
                </p>
              )}
              <form onSubmit={handleSubmit} noValidate>
                {/* FullName label and input */}
                <div className="mb-4">
                  <label
                    htmlFor="fullName"
                    className="block text-sm text-[#64748B] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        fullName: e.target.value,
                      })
                    }
                    className="w-full border border-slate-200 rounded-xl px-3 py-3 outline-none focus:border-[#2563EB] transition"
                  />
                  {/* Display Full Name validation error */}
                  {errors.fullName && (
                    <p className="text-red-500 text-xs mt-2">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div className="mb-4">
                  <label
                    htmlFor="email"
                    className="block text-sm text-[#64748B] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                    className="w-full border border-slate-200 rounded-xl px-3 py-3 outline-none focus:border-[#2563EB] transition"
                  />
                  {/* Display Full Name validation error */}
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-2">{errors.email}</p>
                  )}
                </div>

                {/* Subject */}
                <div className="mb-4">
                  <label
                    htmlFor="subject"
                    className="block text-sm text-[#64748B] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="What is your enquiry about?"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        subject: e.target.value,
                      })
                    }
                    className="w-full border border-slate-200 rounded-xl px-3 py-3 outline-none focus:border-[#2563EB] transition"
                  />
                  {/* Display Full Name validation error */}
                  {errors.subject && (
                    <p className="text-red-500 text-xs mt-2">
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="mb-4">
                  <label
                    htmlFor="message"
                    className="block text-sm text-[#64748B] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    placeholder="Write your message..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        message: e.target.value,
                      })
                    }
                    className="w-full border border-slate-200 rounded-xl px-3 py-3 outline-none focus:border-[#2563EB] transition resize-none"
                  ></textarea>
                  {/* Display Full Name validation error */}
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-2">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-[#2563EB] text-white font-semibold py-3 rounded-xl hover:bg-blue-800 transition duration-300 cursor-pointer"
                >
                  Send Message
                </button>
              </form>
              {/* Display email sending error */}
              {sendError && (
                <p className="text-red-600 text-sm mt-3">{sendError}</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactForm;
