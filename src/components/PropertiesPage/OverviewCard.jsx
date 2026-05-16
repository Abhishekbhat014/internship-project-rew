import React from 'react';
import { MapPinIcon, Calendar, BedDoubleIcon, Bath, BathIcon, RulerDimensionLineIcon, SquareParkingIcon, CalendarPlus2Icon } from 'lucide-react';

const OverviewCard = ({ data }) => {
  if (!data) return null;
  const { title, price, location, listingType, specs, type } = data;

  return (
    <div id="section-overview" className="bg-white rounded-md border border-gray-100 p-6 md:p-8 shadow-sm scroll-mt-[120px]">
      {/* Header: Title, Price, Location */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-8 pb-8 border-b border-gray-100">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3 leading-tight">{title}</h1>
          <div className="flex items-center text-gray-500 gap-3">
            <div className="flex items-center">
              <MapPinIcon className="w-5 h-5 mr-1.5 text-brand-blue"/>
              <span>{location}</span>
            </div>
          </div>
        </div>
        <div className="text-left md:text-right flex flex-col items-start md:items-end gap-2">
          <span className="text-4xl font-bold text-brand-blue tracking-tight">{price}</span>
          <span className="inline-block px-3 py-1 bg-gray-50 text-gray-600 text-xs font-bold rounded-md shadow-sm border border-gray-100 uppercase tracking-wider">{listingType}</span>
        </div>
      </div>

      {/* Quick Specs Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-7 mb-8 pb-8 border-b border-gray-100">
        <div className="flex items-start gap-2">
          <div className="p-2.5 bg-blue-50 rounded-md text-brand-blue">
            <BedDoubleIcon/>
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Bedrooms</p>
            <p className="font-bold text-gray-900">{specs.bedrooms}</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <div className="p-2.5 bg-blue-50 rounded-md text-brand-blue">
            <BathIcon />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Bathrooms</p>
            <p className="font-bold text-gray-900">{specs.bathrooms}</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <div className="p-2.5 bg-blue-50 rounded-md text-brand-blue">
            <RulerDimensionLineIcon />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Area</p>
            <p className="font-bold text-gray-900">{specs.area}</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <div className="p-2.5 bg-blue-50 rounded-md text-brand-blue">
            <SquareParkingIcon/>
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Parking</p>
            <p className="font-bold text-gray-900">{specs.parking}</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <div className="p-2.5 bg-blue-50 rounded-md text-brand-blue">
            <CalendarPlus2Icon />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Founding Year</p>
            <p className="font-bold text-gray-900">{specs.foundingYear}</p>
          </div>
        </div>
      </div>

      {/* Property Type */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-3">Property Type</h3>
        <span className="inline-block px-4 py-1.5 bg-brand-blue text-white text-sm font-medium rounded-md uppercase tracking-wider">{type}</span>
      </div>
    </div>
  );
};

export default OverviewCard;
