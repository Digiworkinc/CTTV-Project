
import React from 'react';

const SkeletonLoader: React.FC = () => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden animate-pulse">
      <div className="bg-gray-700 h-48 w-full"></div>
      <div className="p-4">
        <div className="h-6 bg-gray-700 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-700 rounded w-1/2 mb-4"></div>
        <div className="flex justify-end">
          <div className="h-8 bg-gray-700 rounded w-1/4"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonLoader;
