import React from 'react';

interface MainContainerProps {
  children: React.ReactNode;
}

export const MainContainer: React.FC<MainContainerProps> = ({ children }) => {
  return (
    <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 py-6 md:px-6 md:py-8 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-start">
      {children}
    </main>
  );
};
