
import React, { useState, useEffect } from 'react';
import { CCTV } from '../types';

interface CctvCardProps {
  cctv: CCTV;
}

const PinIcon: React.FC<{ className: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.1.4-.223.654-.369.625-.36.994-.721 1.29-1.047.296-.326.544-.68.74-1.045l.013-.025.01-.021.006-.013a1.502 1.502 0 00.032-.07.013.013 0 00-.01-.016.013.013 0 00-.016-.012l-.004-.002a1.002 1.002 0 00-.998-.046 1 1 0 00-.62.43l-.003.006-.014.028-.01.021-.006.013a.98.98 0 01-.032.07.013.013 0 01.01.016.013.013 0 01.016.012.004.004 0 01.004.002 1 1 0 00.998.046c.36-.204.658-.4.893-.628.234-.228.435-.473.596-.725.16-.252.29-.51.38-.771.09-.26.15-.52.18-.776l.01-.025a1.47 1.47 0 00.023-.14L15 9.25c0-.966-.379-1.854-1.025-2.5l-.003-.002-3.99-4.002a.75.75 0 00-1.06 0l-4.002 3.99a3.75 3.75 0 00-1.025 2.502l-.002.003v.002l.002.003.003.004.004.003a.75.75 0 00.98.243l.003-.001a.75.75 0 00.244-.98l-.003-.004-.004-.003-.002-.003v-.002l.002-.003a2.25 2.25 0 01.615-1.502l3.99-4.001a.75.75 0 011.06 0l4.001 3.99a2.25 2.25 0 01.615 1.502V15a2.25 2.25 0 01-2.25 2.25h-5.25a.75.75 0 010-1.5h5.25a.75.75 0 00.75-.75V9.25a.75.75 0 00-.75-.75h-.375a.75.75 0 00-.75.75v.013l-.006.013-.01.021-.014.028-.002.005a2.49 2.49 0 01-.62.43 1 1 0 01-.998-.046l-.004-.002a.013.013 0 01-.016-.012.013.013 0 01.01-.016.98.98 0 01.032-.07l.006-.013.01-.021.014-.028.003-.006a1 1 0 01.62-.43 1 1 0 01.998.046.004.004 0 00.004.002.013.013 0 00.016.012.013.013 0 00.01-.016c0-.024-.01-.048-.032-.07l-.006-.013-.01-.021-.013-.025c-.2-.365-.447-.718-.74-1.045-.296-.327-.665-.687-1.29-1.047a5.741 5.741 0 00-.935-.509c-.186-.1-.4-.223-.654-.369a5.741 5.741 0 00-.28-.14l-.019-.008-.006-.003h-.002L10 1a1 1 0 00-.883.543l-4 8a1 1 0 00.113 1.32l4 4a1 1 0 001.32.112l8-4a1 1 0 00.543-.883v-3a1 1 0 00-2 0v3l-7.293 3.647 3.646-3.647a1 1 0 00-1.414-1.414L3.32 12.89l3.293-6.586 6.586 3.293-1.414 1.414a1 1 0 101.414 1.414l1.414-1.414z" clipRule="evenodd" />
    </svg>
);


const REFRESH_INTERVAL = 10000; // 10 seconds

const CctvCard: React.FC<CctvCardProps> = ({ cctv }) => {
  const [imageUrl, setImageUrl] = useState(`${cctv.url}?_=${new Date().getTime()}`);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const refreshImage = () => {
      setIsLoading(true);
      setHasError(false);
      setImageUrl(`${cctv.url}?_=${new Date().getTime()}`);
      setLastUpdated(new Date());
    };

    const intervalId = setInterval(refreshImage, REFRESH_INTERVAL);

    return () => clearInterval(intervalId);
  }, [cctv.url]);

  return (
    <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out flex flex-col">
      <div className="relative">
        {isLoading && !hasError && (
          <div className="absolute inset-0 bg-gray-700 flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
          </div>
        )}
        {hasError && (
          <div className="absolute inset-0 bg-gray-700 flex flex-col items-center justify-center text-center p-4">
             <svg className="w-12 h-12 text-red-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            <p className="text-red-400 font-semibold">Sinyal Terputus</p>
            <p className="text-xs text-gray-400">Gagal memuat gambar.</p>
          </div>
        )}
        <img
          src={imageUrl}
          alt={`CCTV Live from ${cctv.name}`}
          className={`w-full h-48 object-cover transition-opacity duration-500 ${isLoading || hasError ? 'opacity-0' : 'opacity-100'}`}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
        />
        <div className="absolute top-2 left-2 bg-black bg-opacity-60 text-white text-xs font-bold py-1 px-2 rounded-full flex items-center">
          <span className={`w-2 h-2 rounded-full mr-2 ${hasError ? 'bg-red-500' : 'bg-green-500 animate-pulse'}`}></span>
          {hasError ? 'Offline' : 'Online'}
        </div>
      </div>
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-lg text-white">{cctv.name}</h3>
          <div className="flex items-center mt-1 text-sm text-gray-400">
            <PinIcon className="w-4 h-4 mr-1.5 text-cyan-400" />
            <span>{cctv.location}</span>
          </div>
        </div>
        <div className="mt-4 text-right text-xs text-gray-500">
          <p>Diperbarui:</p>
          <p>{lastUpdated.toLocaleTimeString('id-ID')}</p>
        </div>
      </div>
    </div>
  );
};

export default CctvCard;
