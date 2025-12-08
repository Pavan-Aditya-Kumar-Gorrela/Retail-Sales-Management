import React from 'react';
import { Search, Menu } from 'lucide-react';

const Header = ({ title, searchTerm, onSearchChange, onMenuClick }) => {
  return (
    <>
      {/* Mobile header */}
      <header className="bg-white shadow-sm border-b border-gray-200 md:hidden">
        <div className="flex items-center justify-between p-4">
          <button 
            onClick={onMenuClick}
            className="text-gray-500 hover:text-gray-700"
          >
            <Menu className="w-6 h-6" />
          </button>
          <h4 className="text-lg font-semibold text-black">{title}</h4>
          <div className="w-6"></div>
        </div>
      </header>

      {/* Desktop header */}
      <header className="bg-white shadow-sm border-b border-gray-200 hidden md:block">
        <div className="px-6 py-4 flex items-center justify-between">
          <h4 className="text-xl font-semibold text-black">{title}</h4>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Name, Phone no."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
