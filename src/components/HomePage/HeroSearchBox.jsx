import React from "react";

const HeroSearchBox = () => {
  return (
    <div className="relative flex-1 focus: border-brand-blue">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <svg
          className="h-5 w-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          ></path>
        </svg>
      </div>
      <input
        className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-brand-blue focus:border-brand-blue sm:text-sm text-gray-900"
        placeholder="Search properties..."
        type="text"
      />
    </div>
  );
};

export default HeroSearchBox;
