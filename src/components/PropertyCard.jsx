import { Link } from "react-router-dom";

// This PropertyCard component has the design of each card displayed in featured properties.
// In other hand, it represents one single card.
// When any of the cards is clicked, then take us PropertyDetails page.
function PropertyCard({ property }) {
  return (
    <>
      {/* Property Card */}
      {/* Displays a single property card informations */}
      <Link
        to={`/properties/${property.id}`}
        className="block bg-white rounded-2xl shadow-md overflow-hidden"
      >
        <img
          src={property.image}
          alt={property.name}
          className="w-full h-52 sm:h-60 object-cover"
        />
        <div className="p-5">
          <h3 className="text-lg sm:text-xl font-bold text-[#172554]">
            {property.name}
          </h3>

          <p className="text-sm text-[#64748B] mt-2">{property.location}</p>

          <p className="text-lg font-bold text-[#2563EB] mt-3">
            ₦{property.price.toLocaleString("en-NG")}
          </p>
          <div className="flex items-center justify-between mt-4 text-sm text-[#64748B]">
            {property.type !== "Land" && (
              <>
                <span>{property.bedrooms} Beds</span>
                <span>{property.bathrooms} Baths</span>
              </>
            )}
            <span>{property.area}</span>
          </div>
        </div>
      </Link>
    </>
  );
}

export default PropertyCard;
