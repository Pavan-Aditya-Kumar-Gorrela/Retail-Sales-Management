import React from 'react';

const Checkbox = ({ label, checked, onChange }) => (
  <label className="flex items-center gap-2 cursor-pointer hover:bg-slate-50 p-1 rounded">
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="w-4 h-4 text-blue-500 border-slate-300 rounded focus:ring-2 focus:ring-blue-500"
    />
    <span className="text-sm text-slate-700">{label}</span>
  </label>
);

export default Checkbox;
