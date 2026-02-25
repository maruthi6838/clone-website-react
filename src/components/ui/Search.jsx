import React from "react";
import { FaSearch } from "react-icons/fa";

const SearchBlock = () => {
  return (
    <div className="relative w-20 h-20 bg-blue-800 flex items-center justify-center">
      <div className="absolute -left-3 top-0 h-full w-6 bg-white rotate-12"></div>
      <FaSearch className="text-white text-lg relative z-10" />

    </div>
  );
};

export default SearchBlock;
