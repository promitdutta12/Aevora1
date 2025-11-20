import React from 'react';
import { Loader2, Download, Share2, Sparkles } from 'lucide-react';

interface GeneratedResultProps {
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

const GeneratedResult: React.FC<GeneratedResultProps> = ({ imageUrl, isLoading, error }) => {
  if (!imageUrl && !isLoading && !error) return null;

  const handleDownload = () => {
    if (imageUrl) {
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = 'aevora-reunion.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto fade-in scroll-mt-24" id="result-section">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-serif text-gray-900 mb-4">Your Moment</h2>
        <div className="w-16 h-1 bg-gray-900 mx-auto rounded-full mb-4"></div>
        <p className="text-gray-500 font-light text-lg">A timeless connection, beautifully reimagined.</p>
      </div>

      <div className="relative w-full bg-white rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden min-h-[500px] flex items-center justify-center border border-gray-50">
        {isLoading && (
          <div className="flex flex-col items-center space-y-8 p-12">
            <div className="relative">
              <div className="absolute inset-0 bg-gray-100 rounded-full blur-2xl opacity-60 animate-pulse scale-150"></div>
              <Loader2 className="w-16 h-16 text-gray-900 animate-spin relative z-10 stroke-1" />
            </div>
            <div className="text-center space-y-3">
              <p className="text-xl font-serif text-gray-900">Weaving memories together...</p>
              <p className="text-sm text-gray-500 max-w-xs mx-auto font-light">
                The AI is carefully composing your past and present into a single photorealistic moment.
              </p>
            </div>
          </div>
        )}

        {error && (
          <div className="text-center p-12 max-w-md">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl font-serif">!</span>
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">Generation Failed</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{error}</p>
          </div>
        )}

        {imageUrl && !isLoading && (
          <div className="relative group w-full h-full bg-white">
            <img 
              src={imageUrl} 
              alt="Generated reunion" 
              className="w-full h-auto max-h-[85vh] object-contain mx-auto"
            />
            
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 pointer-events-none" />

            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-white/90 via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex justify-center items-end pb-10">
              <button 
                onClick={handleDownload}
                className="flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-full font-medium shadow-xl hover:bg-gray-800 hover:scale-105 transition-all transform translate-y-4 group-hover:translate-y-0"
              >
                <Download size={20} />
                Download Portrait
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GeneratedResult;