import React from 'react';

const FilterGroup = ({ title, icon, children }) => (
  <div className="space-y-2">
    <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
      {icon}
      <span>{title}</span>
    </div>
    <div className="space-y-2">
      {children}
    </div>
  </div>
);

export default FilterGroup;
