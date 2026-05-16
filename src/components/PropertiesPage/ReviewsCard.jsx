import React from 'react';
import { Star, Train, MapPin, Shield, UserCheck, CheckCircle2, Wrench, ChevronDown } from 'lucide-react';

const iconMap = {
  "Connectivity": <Train className="w-5 h-5" />,
  "Neighbourhood": <MapPin className="w-5 h-5" />,
  "Safety": <Shield className="w-5 h-5" />,
  "Livability": <UserCheck className="w-5 h-5" />,
};

const ReviewsCard = ({ data }) => {
  if (!data) return null;
  const { overall, locationName, projectTitle, distribution, categories, pros, cons } = data;

  return (
    <div id="section-reviews" className="bg-white rounded-md border border-gray-100 p-6 md:p-8 shadow-sm scroll-mt-[130px]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{projectTitle}</p>
          <h3 className="text-2xl font-bold text-gray-900">{locationName}</h3>
        </div>
        <ChevronDown className="w-6 h-6 text-gray-400 cursor-pointer hidden md:block" />
      </div>

      {/* Global Rating Summary Block */}
      <div className="flex flex-col sm:flex-row items-center gap-10 mb-12 bg-gray-50/50 p-6 rounded-md border border-gray-100">
        {/* Left: Purple Box */}
        <div className="w-32 h-32 bg-indigo-900 rounded-xl flex flex-col items-center justify-center text-white shadow-lg">
          <span className="text-4xl font-bold">{overall}</span>
          <span className="text-xs font-medium opacity-80 mt-1">Out of 5</span>
        </div>

        {/* Right: Distribution Bars */}
        <div className="flex-1 w-full space-y-3">
          {distribution.map((item) => (
            <div key={item.stars} className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 w-10">
                <span className="text-sm font-bold text-gray-600">{item.stars}</span>
                <Star className="w-3.5 h-3.5 fill-indigo-900 text-indigo-900" />
              </div>
              <div className="flex-1 h-2 bg-gray-200 rounded-md overflow-hidden">
                <div 
                  className="h-full bg-indigo-600 rounded-md" 
                  style={{ width: `${item.percent}%` }}
                />
              </div>
              <span className="text-sm font-bold text-indigo-900 w-8">{item.percent}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Category Ratings Section */}
      <div className="mb-10">
        <h4 className="text-sm font-bold text-gray-900 mb-6 flex items-center gap-2">
          Ratings based on features
          <span className="text-gray-400 text-xs bg-gray-100 w-4 h-4 flex items-center justify-center rounded-md cursor-help">i</span>
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
          {categories.map((cat, i) => (
            <div key={i} className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-md bg-gray-50 text-indigo-600">
                    {iconMap[cat.label] || <Star className="w-5 h-5" />}
                  </div>
                  <span className="text-sm font-bold text-gray-700">{cat.label}</span>
                </div>
                <span className="text-sm font-bold text-indigo-900">{cat.rating}</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-md overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 rounded-md" 
                  style={{ width: `${(parseFloat(cat.rating) / 5) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pros & Cons */}
      <div className="grid md:grid-cols-2 gap-8 border-t border-gray-100 pt-8">
        {/* Pros */}
        <div>
          <h4 className="flex items-center gap-2 text-emerald-600 font-bold mb-4">
            <CheckCircle2 className="w-5 h-5" />
            Good things here
          </h4>
          <div className="flex flex-wrap gap-2">
            {pros.map((pro, i) => (
              <span key={i} className="px-4 py-2 bg-gray-50 text-gray-600 text-sm font-medium rounded-md border border-gray-100">{pro}</span>
            ))}
            <span className="px-4 py-2 text-brand-blue text-sm font-bold">+1 More</span>
          </div>
        </div>

        {/* Cons */}
        <div>
          <h4 className="flex items-center gap-2 text-pink-600 font-bold mb-4">
            <Wrench className="w-5 h-5" />
            Things that need improvement
          </h4>
          <div className="flex flex-wrap gap-2">
            {cons.map((con, i) => (
              <span key={i} className="px-4 py-2 bg-gray-50 text-gray-600 text-sm font-medium rounded-md border border-gray-100">{con}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewsCard;
