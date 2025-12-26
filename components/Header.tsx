// components/Header.tsx

import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-sky-50 z-10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center">
        <div className="flex items-center gap-2">
          <div className="text-3xl">📝</div>
          <h1 className="text-2xl font-bold">Next Note App</h1>
        </div>
      </div>
    </header>
  );
};

export default Header;