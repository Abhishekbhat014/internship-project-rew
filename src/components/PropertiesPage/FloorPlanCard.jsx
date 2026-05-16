import React from 'react';
import { Layers } from 'lucide-react';

const FloorPlanCard = ({ image }) => {
  return (
    <div id="section-floorplan" className="bg-white rounded-md border border-gray-100 p-6 md:p-8 shadow-sm scroll-mt-[130px]">
      <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Layers className="w-5 h-5 text-brand-blue" />
        Floor Plan
      </h3>
      <div className="bg-gray-50 rounded-md border border-gray-100 p-8 flex items-center justify-center">
        <img 
          src={image} 
          className="max-w-full h-auto rounded-md shadow-md grayscale contrast-125 mix-blend-multiply opacity-80" 
          alt="Architectural Floor Plan" 
        />
      </div>
      <p className="mt-4 text-sm text-gray-500 text-center font-medium italic">
        Floor plan for visual representation only. Exact dimensions may vary.
      </p>
    </div>
  );
};

export default FloorPlanCard;
