import Categories from "../data/PropCategories";

function PropertyCategory() {
  return (
    <>
      {/* Property Categories section*/}
      <section className="w-full px-3 py-12 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto">
          {/*Property Categories Heading */}
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#172554]">
              Explore Properties by Category
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-[#64748B] mt-3">
              Find the perfect property that matches your lifestyle and needs.
            </p>
          </div>
          {/* Property Categories Grid card*/}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* mapping the grid card */}
            {Categories.map((category) => (
              <div
                key={category.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md h-80"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full object-cover h-50"
                />
                <div className="p-5">
                  <h3 className=" text-lg sm:text-xl font-bold text-[#172554]">
                    {category.name}
                  </h3>
                  <p className="text-sm text-[#64748B] mt-2">
                    {category.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
export default PropertyCategory;
