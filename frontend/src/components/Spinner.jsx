import React from 'react';

const Spinner = () => (
  <div className="flex flex-col items-center justify-center py-12">
    <div className="relative w-12 h-12">
      <div className="absolute inset-0 border-4 border-emerald-100 rounded-full"></div>
      <div className="absolute inset-0 border-4 border-emerald-600 rounded-full border-t-transparent animate-spin"></div>
    </div>
    <p className="mt-4 text-sm font-medium text-emerald-600 animate-pulse">Loading delicious food...</p>
  </div>
);

export default Spinner;
