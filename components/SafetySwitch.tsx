import React from 'react';

interface SafetySwitchProps {
  isArmed: boolean;
  onToggle: () => void;
}

const SafetySwitch: React.FC<SafetySwitchProps> = ({ isArmed, onToggle }) => {
  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative w-32 h-48 bg-neutral-800 rounded-lg shadow-2xl border-4 border-neutral-700 flex flex-col items-center p-2">
        {/* Label */}
        <div className="text-xs font-bold text-gray-400 mb-2 font-stencil tracking-widest text-center w-full border-b border-gray-600 pb-1">
          SAFETY
        </div>

        {/* The Toggle Mechanism */}
        <div 
          className="relative flex-1 w-full flex items-center justify-center cursor-pointer"
          onClick={onToggle}
        >
          {/* Backplate */}
          <div className="w-10 h-24 bg-black rounded-full shadow-inner border border-gray-700 relative">
             {/* The Toggle Switch Itself */}
             <div 
                className={`absolute w-full h-1/2 rounded-full border-2 border-gray-600 shadow-md transition-all duration-300 ease-out transform ${
                  isArmed 
                    ? 'top-0 bg-gradient-to-b from-green-500 to-green-700 translate-y-full' 
                    : 'top-0 bg-gradient-to-b from-gray-300 to-gray-500'
                }`}
             >
                {/* Grip Lines */}
                <div className="w-6 h-1 bg-black/20 mx-auto mt-3 rounded-full"></div>
                <div className="w-6 h-1 bg-black/20 mx-auto mt-1 rounded-full"></div>
                <div className="w-6 h-1 bg-black/20 mx-auto mt-1 rounded-full"></div>
             </div>
          </div>
        </div>

        {/* Status Light */}
        <div className="mt-4 flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full transition-colors duration-300 ${isArmed ? 'bg-alarm-red animate-blink shadow-[0_0_10px_#E74C3C]' : 'bg-green-800'}`}></div>
          <span className={`text-sm font-mono font-bold ${isArmed ? 'text-alarm-red' : 'text-green-700'}`}>
            {isArmed ? 'ARMED' : 'SAFE'}
          </span>
        </div>
      </div>
      
      {/* Caution Stripe Bottom */}
      <div className="w-32 h-4 mt-1 hazard-stripe rounded-b shadow-lg"></div>
    </div>
  );
};

export default SafetySwitch;
