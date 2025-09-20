
import React from 'react';

const CameraIcon: React.FC<{className: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 10.5c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2Zm0-2.5c2.49 0 4.5 2.01 4.5 4.5s-2.01 4.5-4.5 4.5-4.5-2.01-4.5-4.5 2.01-4.5 4.5-4.5Zm0-2C6.48 6 2 10.48 2 16.5c0 1.25.32 2.42.88 3.45l1.43-1.43C4.12 17.65 4 17.09 4 16.5 4 11.58 7.58 8 12 8s8 3.58 8 8.5c0 .59-.12 1.15-.31 1.68l1.43 1.43c.56-1.03.88-2.2.88-3.45C22 10.48 17.52 6 12 6Zm10.75 14.25-1.42-1.42C20.48 17.79 20 16.17 20 14.5c0-4.41-3.59-8-8-8-1.67 0-3.29.52-4.63 1.45L5.95 6.52C7.81 5.56 9.83 5 12 5c6.63 0 12 5.37 12 12 0 2.17-.56 4.19-1.52 6.05l-1.42-1.42c.63-1.39 1-2.94 1-4.63 0-1.07-.16-2.09-.46-3.05l-1.57 1.57c.2.92.33 1.88.33 2.88 0 .8-.12 1.58-.34 2.31l-1.42-1.42c.1-.53.16-1.08.16-1.64 0-.85-.14-1.67-.4-2.44l-1.57 1.57c.18.57.27 1.17.27 1.77Z"/>
  </svg>
);

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <CameraIcon className="h-8 w-8 text-cyan-400" />
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Yogyakarta <span className="text-cyan-400">CCTV Live</span>
            </h1>
          </div>
          <div className="text-sm font-medium text-gray-400">
            Real-time City Monitoring
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
