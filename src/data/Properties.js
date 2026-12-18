import lands from "../assets/lands.jpg";
import duplexes7 from "../assets/duplexes7.jpg";
import houses4 from "../assets/houses4.avif";
import houses from "../assets/Houses.avif";
import apartments4 from "../assets/apartments4.avif";
import apartments5 from "../assets/apartments5.avif";

const properties = [
  {
    id: 1,
    name: "Luxury Modern Villa",
    location: "Enugu, Nigeria",
    city: "Enugu",
    price: 75000000,
    type: "House",
    bedrooms: 5,
    bathrooms: 4,
    area: "450 sqm",
    image: houses,
    description:
      "A spacious modern villa designed for comfortable family living, featuring elegant interiors and generous living spaces.",
    parking: 3,
    security: "24-hour security",
  },
  {
    id: 2,
    name: "Contemporary Apartment",
    location: "Lekki, Lagos",
    city: "Lagos",
    price: 160000000,
    type: "Apartment",
    bedrooms: 3,
    bathrooms: 2,
    area: "180 sqm",
    image: apartments4,
    description:
      "A stylish contemporary apartment offering modern comfort, beautiful interiors and convenient urban living.",
    parking: 2,
    security: "24-hour security",
  },
  {
    id: 3,
    name: "Executive Duplex",
    location: "Asokoro, Abuja",
    city: "Abuja",
    price: 150000000,
    type: "Duplex",
    bedrooms: 6,
    bathrooms: 5,
    area: "600 sqm",
    image: duplexes7,
    description:
      "A spacious executive residence featuring contemporary architecture, generous living spaces and premium finishes.",
    parking: 3,
    security: "24-hour security",
  },
  {
    id: 4,
    name: "Family Residential Home",
    location: "Independence Layout, Enugu",
    city: "Enugu",
    price: 80000000,
    type: "House",
    bedrooms: 4,
    bathrooms: 3,
    area: "400 sqm",
    image: houses4,
    description:
      "A welcoming family home with spacious rooms, a comfortable layout and a peaceful residential atmosphere.",
    parking: 2,
    security: "Gated compound with security personnel",
  },
  {
    id: 5,
    name: "Luxury Penthouse",
    location: "Victoria Island, Lagos",
    city: "Lagos",
    price: 150000000,
    type: "Apartment",
    bedrooms: 4,
    bathrooms: 4,
    area: "350 sqm",
    image: apartments5,
    description:
      "An elegant luxury penthouse offering sophisticated interiors, spacious living areas and an exclusive urban lifestyle.",
    parking: 2,
    security: "24-hour security",
  },
  {
    id: 6,
    name: "Residential Land",
    location: "Gwarinpa, Abuja",
    city: "Abuja",
    price: 65000000,
    type: "Land",
    bedrooms: 0,
    bathrooms: 0,
    area: "600 sqm",
    image: lands,
    description:
      "A well-positioned residential plot offering an excellent opportunity to develop a beautiful home in a growing neighbourhood.",
    parking: 0,
    security: "Secured residential estate",
  },
];

export default properties;
