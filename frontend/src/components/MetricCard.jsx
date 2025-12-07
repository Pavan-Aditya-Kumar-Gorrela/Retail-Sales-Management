import React from 'react';

const MetricCard = ({ title, value, icon }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>
      </div>
      <div className="p-3 rounded-full bg-gray-100">
        {icon}
      </div>
    </div>
  </div>
);

export default MetricCard;
