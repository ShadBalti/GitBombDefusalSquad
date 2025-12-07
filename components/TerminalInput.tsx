import React from 'react';

interface TerminalInputProps {
  value: string;
  onChange: (val: string) => void;
  disabled: boolean;
}

const TerminalInput: React.FC<TerminalInputProps> = ({ value, onChange, disabled }) => {
  return (
    <div className="relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-terminal-green to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
      <div className="relative border-2 border-carbon-black bg-black p-4 rounded-lg shadow-inner shadow-green-900/50">
        <label className="block text-terminal-green font-mono mb-2 text-lg tracking-widest uppercase border-b border-terminal-green/30 pb-1">
          <span className="animate-pulse mr-2">_</span>Paste Error Log Sequence
        </label>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          placeholder="// SYSTEM READY... WAITING FOR INPUT..."
          className="w-full h-48 bg-gray-900/80 text-terminal-green font-terminal text-xl p-4 focus:outline-none focus:ring-1 focus:ring-terminal-green border border-gray-800 rounded resize-none"
          spellCheck={false}
        />
        <div className="absolute bottom-2 right-4 text-xs text-terminal-green/50 font-mono">
          {value.length} CHARS
        </div>
      </div>
    </div>
  );
};

export default TerminalInput;
