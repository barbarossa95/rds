import React, { useState } from 'react';
import { X, Wand2, Download, Image as ImageIcon, Loader2 } from 'lucide-react';
import { generateConceptImage } from '../services/geminiService';
import { ImageSize } from '../types';

interface ImageGenModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ImageGenModal: React.FC<ImageGenModalProps> = ({ isOpen, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<ImageSize>('1K');
  const [loading, setLoading] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    setResultImage(null);

    try {
      const base64Image = await generateConceptImage(prompt, size);
      if (base64Image) {
        setResultImage(base64Image);
      } else {
        setError("Failed to generate image. Please try again.");
      }
    } catch (err) {
      setError("An error occurred. Check your API key or try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white border border-slate-200 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <div>
            <h2 className="text-xl font-bold text-rds-primary flex items-center gap-2">
              <Wand2 className="text-rds-accent" size={20} />
              Concept Visualizer
            </h2>
            <p className="text-sm text-slate-500">Generate visual concepts with RDS AI Lab.</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-rds-primary transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          <div className="grid gap-6">
            {/* Controls */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Prompt</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe your software interface, dashboard concept, or system architecture visualization..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-900 focus:border-rds-accent focus:bg-white focus:outline-none min-h-[100px]"
                />
              </div>
              
              <div className="flex items-end gap-4">
                 <div className="flex-grow">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Resolution</label>
                    <div className="flex gap-2 bg-slate-50 p-1 rounded-lg border border-slate-200 w-fit">
                        {(['1K', '2K', '4K'] as ImageSize[]).map((s) => (
                        <button
                            key={s}
                            onClick={() => setSize(s)}
                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                            size === s ? 'bg-white text-rds-primary shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-rds-primary'
                            }`}
                        >
                            {s}
                        </button>
                        ))}
                    </div>
                 </div>
                 <button
                    onClick={handleGenerate}
                    disabled={loading || !prompt.trim()}
                    className="bg-rds-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-rds-accent disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 min-w-[140px] justify-center"
                 >
                    {loading ? <Loader2 className="animate-spin" size={20} /> : 'Generate'}
                 </button>
              </div>
            </div>

            {/* Preview Area */}
            <div className="min-h-[300px] bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-center relative group">
              {loading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/80 backdrop-blur-sm z-10">
                  <div className="w-12 h-12 border-4 border-rds-primary border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-rds-primary text-sm animate-pulse">Designing concept...</p>
                </div>
              )}
              
              {resultImage ? (
                <div className="relative w-full h-full">
                    <img src={resultImage} alt="Generated concept" className="w-full h-full object-contain rounded-xl" />
                    <a 
                        href={resultImage} 
                        download="rds-concept.png"
                        className="absolute top-4 right-4 bg-white/90 hover:bg-white text-rds-primary p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                    >
                        <Download size={20} />
                    </a>
                </div>
              ) : (
                <div className="text-center text-slate-400">
                  {!error && (
                    <>
                        <ImageIcon className="w-12 h-12 mx-auto mb-2 opacity-20" />
                        <p>Enter a prompt to generate a visualization.</p>
                    </>
                  )}
                  {error && <p className="text-red-500">{error}</p>}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};