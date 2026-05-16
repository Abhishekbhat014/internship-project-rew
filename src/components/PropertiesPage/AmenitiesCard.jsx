import React from 'react';
import { 
  Sparkles, 
  BatteryCharging, 
  Building2, 
  Waves, 
  Gamepad2, 
  Flame, 
  Droplets, 
  ShieldCheck, 
  Dumbbell, 
  Home, 
  Clapperboard 
} from 'lucide-react';

const iconMap = {
  "Partial Power Backup": <BatteryCharging className="w-6 h-6" />,
  "Community Hall": <Building2 className="w-6 h-6" />,
  "Swimming Pool": <Waves className="w-6 h-6" />,
  "Indoor Games": <Gamepad2 className="w-6 h-6" />,
  "Piped Gas Connection": <Flame className="w-6 h-6" />,
  "Water Storage": <Droplets className="w-6 h-6" />,
  "24x7 CCTV Surveillance": <ShieldCheck className="w-6 h-6" />,
  "Gymnasium": <Dumbbell className="w-6 h-6" />,
  "Club House": <Home className="w-6 h-6" />,
  "Open Air Theatre": <Clapperboard className="w-6 h-6" />,
};

const AmenitiesCard = ({ items }) => {
  if (!items) return null;

  return (
    <div id="section-amenities" className="bg-white rounded-md border border-gray-100 p-6 md:p-8 shadow-sm scroll-mt-[130px]">
      <h3 className="text-xl font-bold text-gray-900 mb-8 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-brand-blue" />
        Amenities & Features
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-y-10 gap-x-4">
        {items.map((label, index) => (
          <div key={index} className="flex flex-col items-center text-center gap-3 group">
            <div className="p-4 rounded-md bg-gray-50 text-gray-600 group-hover:bg-brand-blue/10 group-hover:text-brand-blue transition-all duration-300">
              {iconMap[label] || <Sparkles className="w-6 h-6" />}
            </div>
            <span className="text-sm font-bold text-gray-600 group-hover:text-gray-900 transition-colors px-2">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AmenitiesCard;
