import React from 'react';

const Header = () => {
  return (
    <header className="w-full text-center py-10 md:py-16 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-2">
          Stock Ratio Calculator
        </h1>
        <p className="text-gray-500 text-lg md:text-xl font-light">
          Understand stocks easily using simple numbers
        </p>
      </div>
    </header>
  );
};

export default Header;
