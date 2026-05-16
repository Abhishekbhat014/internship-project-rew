import { Link, useNavigate } from "react-router-dom";
import { BedDouble, Bath, Maximize2, MapPin } from "lucide-react";

const PropertyCard = ({
  title,
  price,
  image,
  beds,
  baths,
  area,
  tags = [],
  propertyId = "1",
  location,
  description,
}) => {
  const specs = [
    { value: beds ?? "—", label: "Bed", icon: <BedDouble className="w-4 h-4 shrink-0 text-gray-400" /> },
    { value: baths ?? "—", label: "Bath", icon: <Bath className="w-4 h-4 shrink-0 text-gray-400" /> },
    { value: area ?? "—", label: null, icon: <Maximize2 className="w-4 h-4 shrink-0 text-gray-400" /> },
  ];

  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/property/${propertyId}`)}
      className="relative w-full rounded-md border border-gray-100 bg-white overflow-hidden cursor-pointer flex flex-col h-full shadow-md shadow-black/5 hover:shadow-xl hover:shadow-blue-100/60 transition-shadow duration-300"
    >

      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Tags */}
        {tags.length > 0 && (
          <div className="absolute top-3 left-3 right-3 flex justify-between">
            {tags.map((tag, i) => (
              <span
                key={i}
                className={`text-white text-[12px] font-bold px-2.5 py-1 rounded-md backdrop-blur-sm uppercase ${
                  tag === "Featured" ? "bg-orange-600" : "bg-green-600"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-5 space-y-4 flex flex-col flex-1">
        {/* Title */}
        <h3 className="text-xl font-bold leading-tight tracking-tight text-gray-900 min-h-[56px] line-clamp-2">
          {title}
        </h3>

        {/* Meta row */}
        <div className="flex items-center gap-4 text-sm text-gray-500">
          {location && (
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{location}</span>
            </div>
          )}
        </div>

        {/* Description */}
        {description && (
          <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
            {description}
            <Link
              to={`/property/${propertyId}`}
              onClick={(e) => e.stopPropagation()}
              className="ml-1 text-brand-blue font-medium hover:underline whitespace-nowrap"
            >
              More...
            </Link>
          </p>
        )}

        {/* Specs grid */}
        <div className="grid grid-cols-3 gap-2">
          {specs.map((s) => (
            <div
              key={s.label ?? s.value}
              className="bg-gray-50 rounded-md py-2 px-2 border border-gray-100 flex flex-row items-center gap-1.5"
            >
              {s.icon && <span className="shrink-0 text-gray-400">{s.icon}</span>}
              <span className="text-sm tabular-nums text-gray-500/80 leading-none">{s.value}</span>
              {s.label && <span className="text-[11px] text-gray-400 font-medium">{s.label}</span>}
            </div>
          ))}
        </div>

        {/* Bottom row: price + Book Visit */}
        <div className="flex items-center justify-between gap-3 pt-1 mt-auto">
          <div>
            <p className="text-gray-400 text-sm">Price</p>
            <p className="font-semibold text-black leading-tight">{price}</p>
          </div>
          <Link
            to={`/property/${propertyId}`}
            className="bg-black text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-all hover:bg-gray-800"
          >
            Book Visit
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
