import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';

const LocationCard = ({ location }) => {
  if (!location) return null;

  return (
    <div id="section-location" className="bg-white rounded-md border border-gray-100 p-6 md:p-8 shadow-sm scroll-mt-[130px]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-brand-blue" />
          Property Location
        </h3>
        <a 
          href={location.googleMapsUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-brand-blue font-bold text-sm hover:underline"
        >
          Open in Google Maps
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
      <div className="bg-gray-50 rounded-md border border-gray-100 p-1 overflow-hidden h-[300px] relative shadow-inner">
         <img 
           src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80" 
           className="w-full h-full object-cover grayscale opacity-60" 
           alt="Map Placeholder" 
         />
         <div className="absolute inset-0 flex items-center justify-center">
           <div className="bg-white p-4 rounded-md shadow-2xl flex items-center gap-3 animate-bounce">
              <MapPin className="w-8 h-8 text-brand-blue fill-brand-blue/20" />
              <span className="font-bold text-gray-900">{location.area}, {location.city}</span>
           </div>
         </div>
      </div>
    </div>
  );
};

export default LocationCard;
