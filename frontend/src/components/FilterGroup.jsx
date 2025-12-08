import React from 'react';

const FilterGroup = ({ title, icon, children }) => (
  <div className="space-y-2 bg-white rounded-md border border-black shadow-sm p-3">
    <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3 border border-black">
      {icon}
      <span>{title}</span>
    </div>
    <div className="space-y-2">
      {children}
    </div>
  </div>
);

export default FilterGroup;
