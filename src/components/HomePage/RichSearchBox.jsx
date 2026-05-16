import React from 'react'
import SearchButton from "./SearchButton.jsx"
import HeroSearchBox from "./HeroSearchBox.jsx"
import { useState } from "react";
import DropDown from './DropDown.jsx';

const RichSearchBox = () => {
      // State to manage active tab (Buy, Rent, Sell)
  const [activeTab, setActiveTab] = useState("Buy");

  return (
    <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] p-6 w-full max-w-4xl border border-gray-100">
          {/* Tabs */}
          <div className="flex justify-center gap-2 mb-6">
            {["Buy", "Rent", "Sell"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-lg font-medium text-sm transition-colors duration-700
                       ${activeTab === tab
                    ? "bg-brand-blue text-white"
                    : "text-gray-500 hover:bg-brand-blue hover:text-white"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Inputs */}
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Input */}
            <HeroSearchBox />
            {/* Location Dropdown */}
            <DropDown />
            {/* Search Button */}
            <SearchButton />
          </div>
        </div>
  )
}

export default RichSearchBox