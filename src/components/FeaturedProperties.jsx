// In this component, the propertyCard component was connected and rendered through props destructuring.
// This is the the component that has the cards displayed on the web page.

import PropertyCard from "./PropertyCard";
import properties from "../data/Properties";

function FeaturedProperties() {
  return (
    <>
      {/* featured property section */}
      <section className="w-full px-3 py-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            {/* featured property heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#172554]">
              Featured Properties
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-[#64748B] mt-3">
              Explore our handpicked selection of exceptional properties.
            </p>
          </div>

          {/* grid card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {/* mapping the grid card */}
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default FeaturedProperties;
