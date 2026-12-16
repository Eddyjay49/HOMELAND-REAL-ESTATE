import FeaturedProperties from "../components/FeaturedProperties";
import Hero from "../components/Hero";
import PropertyCategory from "../components/PropertyCategory";
import SearchProperty from "../components/SearchProperty";

function Home() {
  return (
    <>
      <Hero />
      <SearchProperty />
      <PropertyCategory />
      <FeaturedProperties />
    </>
  );
}

export default Home;
