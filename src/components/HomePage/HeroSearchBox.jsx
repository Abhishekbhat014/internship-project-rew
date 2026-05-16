import { LocateFixedIcon } from "lucide-react";
import React from "react";

const HeroSearchBox = () => {
  return (
    <div className="flex items-center flex-1 border border-gray-200 rounded-md px-3 py-3 gap-2 focus-within:ring-1 focus-within:ring-brand-blue focus-within:border-brand-blue transition-all duration-300">
      {/* Search Icon */}
      <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      </svg>

      {/* Input */}
      <input
        className="flex-1 outline-none text-sm text-gray-900 placeholder-gray-400"
        placeholder="Search properties..."
        type="text"
      />

      {/* Locate Icon */}
      <LocateFixedIcon className="w-5 h-5 text-gray-400 flex-shrink-0 cursor-pointer hover:text-brand-blue transition-colors" />
    </div>
  );
};


export default HeroSearchBox;
