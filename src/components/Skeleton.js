// SkeletonLoader.js
import React from 'react';
import './Skeleton.css'; // Import your CSS styles

const SkeletonLoader = () => {
  return (
    <div className="skeleton-loader">
      <div className="spinner"></div>
    </div>
  );
};

export default SkeletonLoader;
