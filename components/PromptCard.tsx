import React, { useState } from 'react';
import { CopyIcon, CheckIcon } from './Icons';

interface PromptCardProps {
  prompt: string;
  type: 'IMAGE' | 'VIDEO';
  index: number;
}

export const PromptCard: React.FC<PromptCardProps> = ({ prompt, type, index }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative bg-glass border border-white/5 hover:border-neon-blue/50 rounded-lg p-5 transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,243,255,0.1)]">
      {/* Label */}
      <div className="absolute -top-3 left-4 bg-void px-2 border border-neon-blue/30 rounded text-xs font-mono text-neon-blue">
        {type}_PROMPT_0{index + 1}
      </div>

      <p className="font-sans text-gray-300 leading-relaxed text-sm tracking-wide">
        {prompt}
      </p>

      <div className="mt-4 flex justify-between items-center border-t border-white/5 pt-3">
        <span className="text-xs text-gray-500 font-mono">TOKENS: {prompt.length}</span>
        <button 
          onClick={handleCopy}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/70 hover:text-neon-blue transition-colors"
        >
          {copied ? (
            <>
              <CheckIcon className="w-4 h-4 text-neon-green" />
              <span className="text-neon-green">Copied</span>
            </>
          ) : (
            <>
              <CopyIcon className="w-4 h-4" />
              <span>Copy Prompt</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
