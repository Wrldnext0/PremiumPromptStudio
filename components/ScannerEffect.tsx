import React from 'react';

export const ScannerEffect: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-xl z-10">
      <div className="absolute top-0 left-0 w-full h-[2px] bg-neon-blue shadow-[0_0_20px_#00f3ff] animate-scan opacity-70"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-blue/10 to-transparent animate-scan" style={{ animationDuration: '2s' }}></div>
      
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px] opacity-20"></div>
      
      {/* Corner markers */}
      <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-neon-blue"></div>
      <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-neon-blue"></div>
      <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-neon-blue"></div>
      <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-neon-blue"></div>
      
      {/* Status text */}
      <div className="absolute bottom-4 right-4 font-mono text-neon-blue text-xs animate-pulse">
        ANALYZING_VECTOR_DATA...
      </div>
    </div>
  );
};
