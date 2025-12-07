import React from 'react';

interface DefusalButtonProps {
  isArmed: boolean;
  isLoading: boolean;
  onClick: () => void;
}

const DefusalButton: React.FC<DefusalButtonProps> = ({ isArmed, isLoading, onClick }) => {
  return (
    <div className="relative flex items-center justify-center p-8">
      {/* Outer Rim */}
      <div className={`rounded-full p-2 transition-all duration-500 ${isArmed ? 'bg-gradient-to-br from-red-900 to-black shadow-[0_0_40px_rgba(231,76,60,0.5)]' : 'bg-gray-800'}`}>
        <div className={`rounded-full p-4 border-4 border-dashed transition-colors duration-300 ${isArmed ? 'border-alarm-red' : 'border-gray-600'}`}>
            
          <button
            onClick={onClick}
            disabled={!isArmed || isLoading}
            className={`
              relative w-48 h-48 rounded-full border-4 border-red-900/50 
              flex items-center justify-center text-center font-stencil text-2xl tracking-widest
              shadow-[inset_0_5px_15px_rgba(0,0,0,0.5),0_10px_20px_rgba(0,0,0,0.8)]
              transition-all duration-300 transform active:scale-95 active:shadow-inner
              ${isArmed && !isLoading 
                ? 'bg-gradient-to-t from-red-700 to-alarm-red text-white cursor-pointer hover:brightness-110 animate-heartbeat' 
                : 'bg-gray-900 text-gray-600 cursor-not-allowed grayscale'
              }
              ${isLoading ? 'animate-none opacity-80' : ''}
            `}
          >
             <span className="relative z-10 drop-shadow-md">
               {isLoading ? (
                 <span className="animate-pulse">ANALYZING...</span>
               ) : (
                 <>INITIATE<br/>DEFUSAL</>
               )}
             </span>

             {/* Glossy Overlay */}
             <div className="absolute top-0 left-0 w-full h-1/2 bg-white/10 rounded-t-full pointer-events-none"></div>
          </button>

        </div>
      </div>
    </div>
  );
};

export default DefusalButton;
