import React from "react";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";

const SearchButton = () => {
  const handleSearch = () => {
    // TODO: Handles the search functionality
  }

  return (
    <Link to="/properties" onClick={handleSearch} className="bg-brand-blue hover:bg-blue-800/90 text-white px-6 py-3 rounded-md font-medium text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap">
      <Search className="w-5 h-5 shrink-0" strokeWidth={2.5} />
      Search
    </Link>
  );
};

export default SearchButton;
