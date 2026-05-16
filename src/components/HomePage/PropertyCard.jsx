import { Link } from 'react-router-dom';

const PropertyCard = ({ title, price, image, beds, baths, area, tags = [] }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group">
      <div className="relative h-64 overflow-hidden">
        <img alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src={image} />
        <div className="absolute top-4 left-4 flex gap-2">
          {tags.map((tag, index) => (
            <span 
              key={index} 
              className={`${
                tag === 'Featured' ? 'bg-yellow-500' : 'bg-brand-blue'
              } text-white text-xs font-semibold px-2.5 py-1 rounded`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="p-6">
        <div className="text-2xl font-bold text-brand-blue mb-2">{price}</div>
        <h3 className="text-lg font-bold text-gray-900 mb-4 line-clamp-1">{title}</h3>
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4 pb-4 border-b border-gray-100">
          {beds && (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg> 
              {beds} Beds
            </span>
          )}
          {baths && (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg> 
              {baths} Baths
            </span>
          )}

          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg> 
            {area}
          </span>
        </div>
        <p className="text-sm text-gray-500 mb-6 line-clamp-2">
          Stunning property with modern amenities and excellent location.
        </p>
        <div className="flex gap-3">
          <Link to="/property/1" className="flex-1 text-center bg-brand-blue text-white py-2 rounded text-sm font-medium hover:bg-blue-800 transition">View Details</Link>
          <button className="flex-1 border border-gray-200 text-gray-700 py-2 rounded text-sm font-medium hover:bg-gray-50 transition">Book Visit</button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
