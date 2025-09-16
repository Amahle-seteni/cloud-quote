// src/components/AnimatedBackground.jsx

import React from 'react';

const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 opacity-20 floating-element"></div>
      <div className="bg-gradient-to-l from-red-500 to-yellow-600 opacity-20 floating-element delay-1"></div>
      <div className="bg-gradient-to-r from-green-500 to-teal-600 opacity-20 floating-element delay-2"></div>
    </div>
  );
};

export default AnimatedBackground;