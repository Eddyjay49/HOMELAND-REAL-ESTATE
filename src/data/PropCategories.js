import apartments from "../assets/apartments.avif";
import duplexes from "../assets/duplexes.jpg";
import Houses from "../assets/Houses.avif";
import mylands from "../assets/mylands.jpg";

const Categories = [
  {
    id: 1,
    name: "Houses",
    description: "Explore beautiful houses for your dream home.",
    image: Houses,
  },
  {
    id: 2,
    name: "Apartments",
    description: "Discover comfortable and modern apartments.",
    image: apartments,
  },
  {
    id: 3,
    name: "Duplexes",
    description: "Find spacious duplexes for your family.",
    image: duplexes,
  },
  {
    id: 4,
    name: "Lands",
    description: "Discover land opportunities for your future.",
    image: mylands,
  },
];

export default Categories;
