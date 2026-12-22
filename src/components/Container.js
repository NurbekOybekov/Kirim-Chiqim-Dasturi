import React from 'react';

function Container({ children }) {
  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
      {children}
    </main>
  );
}

export default Container;