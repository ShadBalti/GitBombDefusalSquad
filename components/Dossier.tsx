
import React, { useState } from 'react';
import { DefusalReport } from '../types';

interface DossierProps {
  report: DefusalReport;
}

const Dossier: React.FC<DossierProps> = ({ report }) => {
  const [glassBroken, setGlassBroken] = useState(false);
  const [copied, setCopied] = useState(false);

  const isCritical = report.riskLevel === 'CRITICAL';

  const getThemeColors = () => {
    switch(report.riskLevel) {
      case 'CRITICAL': return { border: 'border-alarm-red', shadow: 'shadow-red-900/50', text: 'text-alarm-red', bg: 'bg-red-950' };
      case 'MODERATE': return { border: 'border-caution-yellow', shadow: 'shadow-yellow-900/50', text: 'text-caution-yellow', bg: 'bg-yellow-950' };
      case 'LOW': return { border: 'border-terminal-green', shadow: 'shadow-green-900/50', text: 'text-terminal-green', bg: 'bg-green-950' };
      default: return { border: 'border-gray-500', shadow: 'shadow-gray-500', text: 'text-gray-500', bg: 'bg-gray-800' };
    }
  };

  const theme = getThemeColors();

  const handleCopy = () => {
    const allCommands = report.steps.map(s => s.command).join('\n');
    navigator.clipboard.writeText(allCommands);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`relative bg-[#f0f0f0] text-gray-900 p-6 md:p-8 rounded-sm shadow-2xl transform rotate-1 transition-all duration-500 animate-in fade-in slide-in-from-bottom-10 border-l-8 ${theme.border}`}>
      {/* Paper texture overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] opacity-30 pointer-events-none"></div>
      
      {/* Header / Meta Data */}
      <div className="mb-6 border-b-2 border-gray-800 pb-2 flex justify-between items-end relative z-10">
        <div>
           <h2 className="font-stencil text-2xl md:text-3xl text-carbon-black uppercase tracking-widest">Defusal Manual</h2>
           <p className="font-mono text-sm text-gray-600">AUTH: SNR_DEVOPS // {new Date().toLocaleTimeString()}</p>
        </div>
        <div className={`font-stencil text-xl border-2 px-2 py-1 transform -rotate-3 ${theme.border} ${theme.text} bg-white`}>
           {report.riskLevel} RISK
        </div>
      </div>

      {/* Danger Meter */}
      <div className="mb-6 bg-gray-300 h-6 w-full rounded-sm border border-gray-500 flex p-1 gap-1">
        <div className={`flex-1 h-full bg-green-500 transition-opacity ${report.riskLevel === 'LOW' ? 'opacity-100 shadow-[0_0_10px_#22c55e]' : 'opacity-30'}`}></div>
        <div className={`flex-1 h-full bg-yellow-500 transition-opacity ${report.riskLevel === 'MODERATE' ? 'opacity-100 shadow-[0_0_10px_#eab308]' : 'opacity-30'}`}></div>
        <div className={`flex-1 h-full bg-red-600 transition-opacity ${isCritical ? 'opacity-100 shadow-[0_0_15px_#dc2626] animate-pulse' : 'opacity-30'}`}></div>
      </div>

      {/* Analysis */}
      <div className="mb-6 font-mono text-sm bg-gray-200 p-4 border-l-4 border-gray-600">
        <h3 className="font-bold text-gray-800 uppercase mb-1">Situation Report:</h3>
        <p className="text-gray-700 leading-relaxed">{report.analysis}</p>
      </div>

      {/* Steps */}
      <div className="space-y-4 relative z-10">
        {report.steps.map((step, idx) => (
          <div key={idx} className="group">
             <div className="flex items-center gap-2 mb-1">
               <span className="font-stencil text-gray-400 text-lg">0{idx + 1}</span>
               <span className="font-mono text-sm font-bold text-gray-700 uppercase">{step.explanation}</span>
             </div>
             <div className="bg-carbon-black p-3 rounded border border-gray-600 shadow-inner font-mono text-terminal-green text-sm md:text-base relative overflow-hidden">
                <code>$ {step.command}</code>
             </div>
          </div>
        ))}
      </div>

      {/* Action Footer with Break Glass Logic */}
      <div className="mt-8 pt-6 border-t border-dashed border-gray-400 flex justify-center relative">
        <div className="relative">
          
          {/* The Actual Copy Button */}
          <button 
            onClick={handleCopy}
            className={`
              bg-carbon-black text-white font-stencil tracking-widest px-8 py-4 rounded 
              border-2 ${copied ? 'border-green-500 text-green-500' : 'border-gray-700 hover:border-gray-500'}
              transition-all duration-200 shadow-xl active:scale-95
            `}
          >
            {copied ? 'COMMANDS COPIED' : 'COPY COMMAND SEQUENCE'}
          </button>

          {/* Break Glass Overlay (Only if Critical and not broken) */}
          {isCritical && !glassBroken && (
             <div 
               onClick={() => setGlassBroken(true)}
               className="absolute inset-0 -m-2 bg-white/10 backdrop-blur-[2px] border-4 border-red-600/50 shadow-2xl cursor-pointer overflow-hidden flex items-center justify-center group z-50 transition-transform active:scale-95"
               style={{
                 backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(220, 38, 38, 0.1) 10px, rgba(220, 38, 38, 0.1) 20px)`
               }}
             >
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent opacity-50"></div>
                
                {/* Label */}
                <div className="bg-alarm-red text-white font-stencil px-4 py-1 text-sm border-2 border-white shadow-lg animate-pulse transform -rotate-2 group-hover:rotate-0 transition-transform">
                   BREAK GLASS
                </div>
                
                {/* Cracks (CSS Art) */}
                <div className="absolute top-0 right-0 w-8 h-8 border-l border-b border-white/30 transform rotate-45"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 border-t border-r border-white/30 transform rotate-12"></div>
             </div>
          )}
        </div>
      </div>
      
      {isCritical && (
        <div className="text-center mt-2 text-[10px] font-mono text-alarm-red font-bold animate-pulse">
           ⚠️ DESTRUCTIVE COMMANDS DETECTED - PROCEED WITH EXTREME CAUTION
        </div>
      )}

    </div>
  );
};

export default Dossier;
