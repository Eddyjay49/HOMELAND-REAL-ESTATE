// Services.jsx
import { Link } from "react-router-dom";

function Services() {
  return (
    <>
      <section className="w-full bg-blue-100 px-3 py-12 sm:px-6 sm:py-16">
        <div className="max-w-7xl mx-auto">
          {/* Services page introduction */}
          <div className="text-center max-w-3xl mx-auto">
            {/* Introductory label */}
            <p className="text-sm sm:text-base font-semibold text-[#2563EB] mb-3">
              WHAT WE OFFER
            </p>

            {/* Main heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#172554]">
              Our Real Estate Services
            </h1>

            {/* Introduction */}
            <p className="text-sm sm:text-base md:text-lg text-[#64748B] leading-7 mt-5">
              At HOMELAND, we provide reliable real estate services designed to
              make finding, choosing and securing your ideal property simpler
              and more rewarding.
            </p>
          </div>
        </div>
      </section>

      {/* Available services section */}
      <section className="w-full bg-white px-3 py-12 sm:px-6 sm:py-16">
        <div className="max-w-7xl mx-auto">
          {/* Section introduction */}
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm sm:text-base font-semibold text-[#2563EB] mb-3">
              WHAT WE DO
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#172554]">
              Services Designed Around You
            </h2>

            <p className="text-sm sm:text-base text-[#64748B] leading-7 mt-4">
              From finding the right property to managing your investment, we're
              here to make your real estate journey easier.
            </p>
          </div>

          {/* Services cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {/* Property Sales card */}
            <div className="bg-[#F8FAFC] p-6 sm:p-7 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition duration-300">
              <h3 className="text-xl font-bold text-[#172554]">
                Property Sales
              </h3>

              <p className="text-sm text-[#64748B] leading-7 mt-3">
                Discover quality residential and commercial properties that
                match your needs, preferences and budget.
              </p>
            </div>

            {/* Property Rentals card */}
            <div className="bg-[#F8FAFC] p-6 sm:p-7 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition duration-300">
              <h3 className="text-xl font-bold text-[#172554]">
                Property Rentals
              </h3>

              <p className="text-sm text-[#64748B] leading-7 mt-3">
                Find comfortable and well-located rental properties suited to
                your lifestyle and accommodation needs.
              </p>
            </div>

            {/* Property Management card */}
            <div className="bg-[#F8FAFC] p-6 sm:p-7 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition duration-300">
              <h3 className="text-xl font-bold text-[#172554]">
                Property Management
              </h3>

              <p className="text-sm text-[#64748B] leading-7 mt-3">
                Get reliable property management support focused on maintaining
                property value and improving ownership experience.
              </p>
            </div>

            {/* Real Estate Consultation card */}
            <div className="bg-[#F8FAFC] p-6 sm:p-7 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition duration-300">
              <h3 className="text-xl font-bold text-[#172554]">
                Real Estate Consultation
              </h3>

              <p className="text-sm text-[#64748B] leading-7 mt-3">
                Make informed property decisions with guidance on property
                selection, investment opportunities and real estate options.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose HOMELAND section */}
      <section className="w-full bg-[#F8FAFC] px-3 py-12 sm:px-6 sm:py-16">
        <div className="max-w-7xl mx-auto">
          {/* Section introduction */}
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm sm:text-base font-semibold text-[#2563EB] mb-3">
              THE HOMELAND DIFFERENCE
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#172554]">
              Why Choose HOMELAND?
            </h2>

            <p className="text-sm sm:text-base text-[#64748B] leading-7 mt-4">
              We are committed to making your property journey more convenient,
              transparent and rewarding.
            </p>
          </div>

          {/* Reasons to choose HOMELAND */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {/* Trusted Guidance */}
            <div className="bg-white p-6 rounded-2xl border border-[#2563EB] shadow-sm">
              <h3 className="text-lg font-bold text-[#172554]">
                Trusted Guidance
              </h3>

              <p className="text-sm text-[#64748B] leading-7 mt-3">
                We help clients navigate property decisions with clarity and
                confidence.
              </p>
            </div>

            {/* Quality Property Options */}
            <div className="bg-white p-6 rounded-2xl border border-[#2563EB] shadow-sm">
              <h3 className="text-lg font-bold text-[#172554]">
                Quality Property Options
              </h3>

              <p className="text-sm text-[#64748B] leading-7 mt-3">
                Explore property options designed to meet different preferences
                and budgets.
              </p>
            </div>

            {/* Customer-Focused Service */}
            <div className="bg-white p-6 rounded-2xl border border-[#2563EB] shadow-sm">
              <h3 className="text-lg font-bold text-[#172554]">
                Customer-Focused Service
              </h3>

              <p className="text-sm text-[#64748B] leading-7 mt-3">
                We put our clients' needs at the centre of every property
                experience.
              </p>
            </div>

            {/* Simplified Experience */}
            <div className="bg-white p-6 rounded-2xl border border-[#2563EB] shadow-sm">
              <h3 className="text-lg font-bold text-[#172554]">
                Simplified Experience
              </h3>

              <p className="text-sm text-[#64748B] leading-7 mt-3">
                We aim to make discovering and exploring properties simple and
                convenient.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-Action section */}
      <section className="w-full bg-white px-3 py-12 sm:px-6 sm:py-16">
        <div className="max-w-5xl mx-auto bg-[#172554] rounded-2xl sm:rounded-3xl px-5 py-10 sm:px-10 sm:py-14 text-center">
          {/* Small introductory label */}
          <p className="text-sm sm:text-base font-semibold text-[#D4A373] mb-3">
            YOUR NEXT CHAPTER STARTS HERE
          </p>

          {/* CTA heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            Ready to Find Your Next Property?
          </h2>

          {/* Supporting text */}
          <p className="text-sm sm:text-base text-slate-200 leading-7 mt-4 max-w-2xl mx-auto">
            Let HOMELAND help you discover a property that matches your
            lifestyle, preferences and aspirations.
          </p>

          {/* CTA button */}
          <Link
            to="/properties"
            className="inline-block bg-[#2563EB] text-white font-semibold px-7 py-3 rounded-xl mt-7 hover:bg-blue-800 transition duration-300"
          >
            Explore Properties
          </Link>
        </div>
      </section>
    </>
  );
}

export default Services;
