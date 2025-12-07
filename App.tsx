import React, { useState } from 'react';
import SafetySwitch from './components/SafetySwitch';
import DefusalButton from './components/DefusalButton';
import TerminalInput from './components/TerminalInput';
import Dossier from './components/Dossier';
import { analyzeErrorLog } from './services/geminiService';
import { DefusalState } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<DefusalState>({
    isArmed: false,
    isDefusing: false,
    logInput: '',
    report: null,
    error: null,
  });

  const handleToggle = () => {
    setState(prev => ({ ...prev, isArmed: !prev.isArmed }));
  };

  const handleInputChange = (val: string) => {
    setState(prev => ({ ...prev, logInput: val }));
  };

  const handleDefuse = async () => {
    if (!state.logInput.trim()) {
      setState(prev => ({ ...prev, error: 'ERR: EMPTY INPUT STREAM' }));
      return;
    }

    setState(prev => ({ ...prev, isDefusing: true, error: null, report: null }));

    try {
      const report = await analyzeErrorLog(state.logInput);
      setState(prev => ({ ...prev, isDefusing: false, report, isArmed: false })); // Auto-disarm after firing
    } catch (err: any) {
      setState(prev => ({ 
        ...prev, 
        isDefusing: false, 
        error: err.message || 'SYSTEM FAILURE' 
      }));
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-caution-yellow selection:text-carbon-black relative">
       {/* Scanline Overlay */}
       <div className="fixed inset-0 crt-overlay z-50 pointer-events-none opacity-20 h-screen w-screen overflow-hidden">
          <div className="w-full h-2 bg-white/10 absolute animate-scanline"></div>
       </div>

      <header className="bg-carbon-black border-b-4 border-caution-yellow p-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-caution-yellow rounded-sm flex items-center justify-center font-stencil text-2xl text-black">
               ⚠
             </div>
             <div>
               <h1 className="font-stencil text-2xl md:text-3xl text-gray-100 tracking-wider">GIT BOMB DEFUSAL SQUAD</h1>
               <div className="text-xs text-caution-yellow font-mono tracking-widest">UNIT 42 // NUCLEAR HAZARD CONSOLE</div>
             </div>
          </div>
          <div className="hidden md:block hazard-stripe w-32 h-6 transform skew-x-12 border border-black"></div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 md:p-8 pb-32">
        
        {/* Error Display */}
        {state.error && (
          <div className="bg-red-900/20 border border-alarm-red text-alarm-red p-4 mb-6 font-mono rounded flex items-center gap-4 animate-bounce">
            <span className="text-2xl">☠</span> {state.error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Controls */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Input Section */}
            <section className="bg-carbon-black/80 p-6 rounded-lg border border-gray-700 shadow-xl backdrop-blur-sm">
              <TerminalInput 
                value={state.logInput} 
                onChange={handleInputChange} 
                disabled={state.isDefusing}
              />
            </section>

            {/* Arming Mechanism */}
            <section className="bg-neutral-900 p-6 rounded-lg border-2 border-gray-700 shadow-2xl flex flex-col items-center relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-2 hazard-stripe opacity-50"></div>
               <div className="absolute bottom-0 left-0 w-full h-2 hazard-stripe opacity-50"></div>
               
               <h3 className="text-gray-500 font-stencil tracking-widest mb-6 text-xl">
                 DEFUSAL PROTOCOL SEQUENCE
               </h3>

               <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                  <SafetySwitch isArmed={state.isArmed} onToggle={handleToggle} />
                  <div className="h-24 w-px bg-gray-700 hidden md:block"></div>
                  <DefusalButton 
                    isArmed={state.isArmed} 
                    isLoading={state.isDefusing} 
                    onClick={handleDefuse} 
                  />
               </div>
            </section>

          </div>

          {/* Right Column: Output */}
          <div className="lg:col-span-7">
             {state.report ? (
               <Dossier report={state.report} />
             ) : (
               <div className="h-full min-h-[400px] border-4 border-dashed border-gray-800 rounded-lg flex items-center justify-center p-8 text-center bg-black/20">
                 <div className="opacity-30">
                   <div className="font-stencil text-6xl text-gray-700 mb-4">CONFIDENTIAL</div>
                   <p className="font-mono text-gray-500">AWAITING THREAT ANALYSIS...</p>
                 </div>
               </div>
             )}
          </div>

        </div>
      </main>

      <footer className="fixed bottom-0 w-full bg-carbon-black border-t border-gray-800 p-2 z-40">
         <div className="max-w-5xl mx-auto flex justify-between items-center text-xs text-gray-600 font-mono">
           <span>SYSTEM STATUS: ONLINE</span>
           <span>POWERED BY GEMINI 2.5 FLASH</span>
           <span>V.1.0.4-BETA</span>
         </div>
      </footer>
    </div>
  );
};

export default App;
