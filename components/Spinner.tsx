
import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 my-16">
      <div className="w-16 h-16 border-4 border-t-purple-500 border-gray-600 rounded-full animate-spin"></div>
      <p className="text-gray-300 text-lg">AI is crafting your logos...</p>
    </div>
  );
};

export default Spinner;
