
import React, { useState, useEffect } from 'react';
import { CCTVS } from './constants';
import { CCTV } from './types';
import CctvCard from './components/CctvCard';
import Header from './components/Header';
import SkeletonLoader from './components/SkeletonLoader';

const App: React.FC = () => {
  const [cctvList] = useState<CCTV[]>(CCTVS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial data loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading
            ? Array.from({ length: CCTVS.length }).map((_, index) => (
                <SkeletonLoader key={index} />
              ))
            : cctvList.map((cctv) => (
                <CctvCard key={cctv.id} cctv={cctv} />
              ))}
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Pantau CCTV Yogyakarta. Data bersumber dari dinas terkait.</p>
        <p>&copy; {new Date().getFullYear()} Yogyakarta Live View. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
