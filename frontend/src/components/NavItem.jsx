import React from 'react';

const NavItem = ({ children, icon, active = false }) => (
  <a 
    href="#" 
    className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
      active 
        ? 'bg-blue-50 text-blue-600' 
        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
    }`}
  >
    {icon && <span className="mr-3">{icon}</span>}
    {children}
  </a>
);

export default NavItem;
