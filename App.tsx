import React, { useState, useRef, useEffect } from 'react';
import { AppState, PromptResult } from './types';
import { analyzeImageAndGeneratePrompts } from './services/geminiService';
import { UploadIcon, SparklesIcon, VideoIcon, ApertureIcon, ZapIcon, LoaderIcon } from './components/Icons';
import { ScannerEffect } from './components/ScannerEffect';
import { PromptCard } from './components/PromptCard';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<PromptResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      setImage(base64);
      // Strip prefix for API
      const base64Data = base64.split(',')[1];
      analyzeImage(base64Data);
    };
    reader.readAsDataURL(file);
  };

  const analyzeImage = async (base64Data: string) => {
    setState(AppState.ANALYZING);
    setError(null);
    try {
      const data = await analyzeImageAndGeneratePrompts(base64Data);
      setResult(data);
      setState(AppState.SUCCESS);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze image. Ensure API Key is valid.");
      setState(AppState.ERROR);
    }
  };

  const resetApp = () => {
    setImage(null);
    setResult(null);
    setState(AppState.IDLE);
  };

  return (
    <div className="min-h-screen text-white font-sans selection:bg-neon-blue selection:text-black">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 glass-panel border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-neon-blue blur-lg opacity-40 animate-pulse"></div>
              <ApertureIcon className="w-8 h-8 text-neon-blue relative z-10" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold tracking-widest text-white">
                LUMINA
              </h1>
              <p className="text-[10px] font-mono text-neon-blue tracking-[0.3em] uppercase">
                Premium CGI Architect
              </p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
              <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse"></div>
              NEURAL_ENGINE_ACTIVE
            </div>
          </div>
        </div>
      </header>

      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        {state === AppState.IDLE && (
          <div className="min-h-[60vh] flex flex-col items-center justify-center text-center animate-float">
            <div 
              className="group relative w-full max-w-2xl border-2 border-dashed border-white/10 hover:border-neon-blue/50 rounded-3xl p-12 transition-all duration-500 cursor-pointer bg-void/50"
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const file = e.dataTransfer.files[0];
                if (file) processFile(file);
              }}
            >
              <div className="absolute inset-0 bg-neon-blue/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl blur-xl"></div>
              
              <div className="relative z-10 flex flex-col items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-500">
                  <UploadIcon className="w-8 h-8 text-neon-blue" />
                </div>
                <div>
                  <h2 className="font-display text-3xl font-bold mb-3">Upload Source Asset</h2>
                  <p className="text-gray-400 max-w-md mx-auto">
                    Drag & drop or click to upload your reference. 
                    <br/>
                    Lumina will generate high-fidelity, viral CGI prompts.
                  </p>
                </div>
                <div className="px-6 py-2 bg-neon-blue/10 border border-neon-blue/30 rounded-full text-neon-blue text-sm font-mono tracking-widest uppercase hover:bg-neon-blue hover:text-black transition-all">
                  Initialize Scan
                </div>
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileSelect}
              />
            </div>
          </div>
        )}

        {(state === AppState.ANALYZING || state === AppState.SUCCESS || state === AppState.ERROR) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Image Preview */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="sticky top-28">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                  {image && (
                    <img src={image} alt="Reference" className="w-full h-auto object-cover opacity-80" />
                  )}
                  {state === AppState.ANALYZING && <ScannerEffect />}
                  
                  <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-neon-blue">INPUT_SOURCE_RAW</span>
                      <button 
                        onClick={resetApp} 
                        className="text-xs font-mono text-white/50 hover:text-white underline"
                      >
                        RESET_MODULE
                      </button>
                    </div>
                  </div>
                </div>

                {state === AppState.ANALYZING && (
                  <div className="mt-8 space-y-4">
                    <div className="flex items-center gap-3">
                      <LoaderIcon className="w-5 h-5 text-neon-blue animate-spin-slow" />
                      <span className="font-mono text-sm text-neon-blue animate-pulse">DECONSTRUCTING VISUAL DNA...</span>
                    </div>
                     <div className="flex items-center gap-3">
                      <LoaderIcon className="w-5 h-5 text-neon-purple animate-spin-slow" />
                      <span className="font-mono text-sm text-neon-purple animate-pulse delay-150">INJECTING CINEMATIC PHYSICS...</span>
                    </div>
                     <div className="flex items-center gap-3">
                      <LoaderIcon className="w-5 h-5 text-neon-pink animate-spin-slow" />
                      <span className="font-mono text-sm text-neon-pink animate-pulse delay-300">RENDERING PREMIUM PROMPTS...</span>
                    </div>
                  </div>
                )}

                {state === AppState.SUCCESS && result && (
                  <div className="mt-6 glass-panel rounded-xl p-6">
                    <h3 className="text-neon-blue font-mono text-sm uppercase mb-4 flex items-center gap-2">
                      <ZapIcon className="w-4 h-4" /> Technical Specifications
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-widest block mb-1">Lighting Engine</span>
                        <div className="flex flex-wrap gap-2">
                          {result.technicalDetails.lighting.map((tag, i) => (
                            <span key={i} className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300 border border-white/5">{tag}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-widest block mb-1">Visual Effects (VFX)</span>
                        <div className="flex flex-wrap gap-2">
                          {result.technicalDetails.vfx.map((tag, i) => (
                            <span key={i} className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300 border border-white/5">{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {state === AppState.ERROR && (
                   <div className="mt-6 p-4 border border-red-500/50 bg-red-900/10 rounded-xl text-red-200 text-sm font-mono">
                      ERROR: {error}
                   </div>
                )}
              </div>
            </div>

            {/* Right Column: Output */}
            <div className="lg:col-span-7">
               {state === AppState.SUCCESS && result && (
                 <div className="space-y-10 animate-[float_1s_ease-out]">
                    
                    {/* Analysis Summary */}
                    <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                         <SparklesIcon className="w-24 h-24 text-white" />
                      </div>
                      <h2 className="font-display text-2xl font-bold mb-4 flex items-center gap-3">
                        <span className="w-2 h-8 bg-neon-purple rounded-full"></span>
                        Visual Core Extraction
                      </h2>
                      <p className="text-gray-300 leading-relaxed font-light text-lg">
                        {result.analysis}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {result.trendingTags.map((tag, i) => (
                          <span key={i} className="px-3 py-1 rounded-full border border-neon-purple/30 bg-neon-purple/10 text-neon-purple text-xs font-bold uppercase tracking-wider">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Image Prompts */}
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        <SparklesIcon className="w-6 h-6 text-neon-blue" />
                        <h3 className="font-display text-xl font-bold text-white">Hyper-Realistic Image Prompts</h3>
                        <div className="h-px flex-1 bg-gradient-to-r from-neon-blue/50 to-transparent"></div>
                      </div>
                      <div className="grid gap-4">
                        {result.imagePrompts.map((prompt, i) => (
                          <PromptCard key={i} prompt={prompt} type="IMAGE" index={i} />
                        ))}
                      </div>
                    </div>

                    {/* Video Prompts */}
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        <VideoIcon className="w-6 h-6 text-neon-pink" />
                        <h3 className="font-display text-xl font-bold text-white">Cinematic Video / UGC Prompts</h3>
                        <div className="h-px flex-1 bg-gradient-to-r from-neon-pink/50 to-transparent"></div>
                      </div>
                       <div className="grid gap-4">
                        {result.videoPrompts.map((prompt, i) => (
                          <PromptCard key={i} prompt={prompt} type="VIDEO" index={i} />
                        ))}
                      </div>
                    </div>

                 </div>
               )}
            </div>

          </div>
        )}
      </main>

      {/* Decorative Background Elements */}
      <div className="fixed top-20 right-0 w-[500px] h-[500px] bg-neon-purple/10 blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse"></div>
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-neon-blue/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>
    </div>
  );
};

export default App;