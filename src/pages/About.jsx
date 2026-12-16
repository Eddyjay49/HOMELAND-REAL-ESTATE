// About.jsx
/*
  About.jsx
  Introduces HOMELAND and tells visitors about the company.
  This page will contain the company's story, mission,
  vision, core values and reasons to choose HOMELAND.
*/
import about from "../assets/about.jpg";
import houses from "../assets/Houses.avif";

function About() {
  return (
    <>
      <section className="w-full bg-[#F8FAFC] px-3 py-8 sm:px-6 sm:py-16">
        <div className="max-w-7xl mx-auto">
          {/* About page hero */}
          <div className="text-center mb-7 max-w-3xl mx-auto sm:mb-10">
            {/* Small introductory text */}
            <p className="text-sm sm:mb-3 sm:text-base mb-2 font-semibold text-[#2563EB] ">
              GET TO KNOW US
            </p>

            {/* Main heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#172554]">
              About HomLand
            </h1>

            {/* Introduction */}
            <p className="text-sm sm:text-base md:text-lg text-[#64748B] leading-7 mt-3 sm:mt-5">
              At HOMELAND, we believe finding the right property is more than
              just finding a building. It is about discovering a place where
              life, comfort and opportunities come together.
            </p>
          </div>

          {/* Company image */}
          <div className="w-full h-64 sm:h-80 md:h-96 bg-[#F8FAFC] rounded-2xl flex items-center justify-center border border-slate-200">
            <img
              src={houses}
              alt="About HOMELAND img"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Who We Are section */}
      <section className="w-full bg-white px-3 py-12 sm:px-6 sm:py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Company introduction */}
          <div>
            <p className="text-sm font-semibold text-[#2563EB] mb-3">
              WHO WE ARE
            </p>

            <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-[#172554]">
              Making Property Dreams a Reality
            </h2>

            <p className="text-sm sm:text-base text-[#64748B] leading-7 mt-5">
              HOMELAND is a real estate company committed to helping individuals
              and families discover properties that meet their needs,
              preferences and aspirations.
            </p>

            <p className="text-sm sm:text-base text-[#64748B] leading-7 mt-4">
              We believe that every property decision is important. That is why
              we aim to make the property discovery process simpler, more
              transparent and more rewarding through quality property options
              and customer-focused service.
            </p>
          </div>

          {/* Company image placeholder */}
          <div className="w-full h-64 sm:h-80 md:h-96 bg-[#F8FAFC] rounded-2xl flex items-center justify-center border border-slate-200">
            <img
              src={about}
              alt="About HOMELAND img"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Mission and Vision section */}
      <section className="w-full bg-[#F8FAFC] px-3 py-12 sm:px-6 sm:py-16">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-6">
          {/* Our Mission card */}
          <div className="flex-1 bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-slate-100">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172554]">
              Our Mission
            </h2>

            <p className="text-sm sm:text-base text-[#64748B] leading-7 mt-4">
              To make property discovery simple, transparent and rewarding by
              connecting individuals and families with properties that suit
              their needs, preferences and aspirations.
            </p>
          </div>

          {/* Our Vision card */}
          <div className="flex-1 bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-slate-100">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172554]">
              Our Vision
            </h2>

            <p className="text-sm sm:text-base text-[#64748B] leading-7 mt-4">
              To become a trusted and leading real estate brand known for
              excellence, integrity and innovation, while helping more people
              find properties they are proud to call home.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
