import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="w-full bg-[#F8FAFC] px-3 py-12 md:py-20">
      <div className="max-w-7xl mx-auto">
        {/* THE CONTAINER DIV FOR LEFT AND RIGHT SIDE*/}
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left side */}
          <div className="w-full md:flex-1">
            <h1 className=" text-4xl sm:text-5xl md:text-7xl font-bold text-[#172554]">
              Find a Place You'll Love to Call a Beautiful Home.
            </h1>
            <p className=" text-base mt-3 sm:text-lg md:text-xl text-[#64748B] md:mt-5 leading-relaxed">
              Discover Exeptional properties and find a place that truly looks
              like home in homeland properties and real estate.
            </p>

            {/* the links controling the buttons */}
            <div className="flex flex-col sm:flex-row gap-5 md:gap-8 mt-5 md:mt-7">
              <Link
                to="/properties"
                className=" bg-blue-600 text-white px-3 py-2 text-center text-sm sm:text-lg md:text-xl md:px-6 md:py-3 rounded-lg cursor-pointer sm:w-auto hover:border border-blue-600 hover:text-blue-600 hover:bg-white transition duration-300"
              >
                Explore Properties
              </Link>

              <Link
                to="/about"
                className="border border-blue-600 text-blue-600 text-center text-sm sm:text-lg md:text-xl px-3 py-2 md:px-6 md:py-3 rounded cursor-pointer sm:w-auto hover:bg-blue-600 hover:text-white transition duration-300"
              >
                Learn more
              </Link>
            </div>
          </div>

          {/* Right side */}
          <div className="w-full md:flex-1">
            <img
              src="https://images.unsplash.com/photo-1706855203772-c249b75fe016"
              alt="Beautiful modern luxury house"
              className="w-full h-62.5 sm:h-80 md:h-100 object-cover rounded-2xl"
              //   className="w-full h-[250px] sm:h-[320px] md:h-[400px] object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
export default Hero;

{
  /* <h1 className="text-4xl md:text-6xl font-bold text-[#172554] leading-tight"></h1> */
}
