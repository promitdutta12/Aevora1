import React, { useState } from 'react';
import { UploadedImage, GenerationState } from './types';
import { generateTimeTravelEmbrace } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import GeneratedResult from './components/GeneratedResult';
import { Sparkles, Heart } from 'lucide-react';

const App: React.FC = () => {
  const [childPhoto, setChildPhoto] = useState<UploadedImage | null>(null);
  const [adultPhoto, setAdultPhoto] = useState<UploadedImage | null>(null);
  const [generation, setGeneration] = useState<GenerationState>({
    isLoading: false,
    error: null,
    resultImage: null
  });

  const handleGenerate = async () => {
    if (!childPhoto || !adultPhoto) return;

    setGeneration({ isLoading: true, error: null, resultImage: null });
    
    // Scroll to result area smoothly
    setTimeout(() => {
      document.getElementById('result-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);

    try {
      const result = await generateTimeTravelEmbrace(childPhoto, adultPhoto);
      setGeneration({
        isLoading: false,
        error: null,
        resultImage: result
      });
    } catch (err: any) {
      setGeneration({
        isLoading: false,
        error: err.message || "An unexpected error occurred",
        resultImage: null
      });
    }
  };

  const isReady = childPhoto && adultPhoto;

  return (
    <div className="min-h-screen bg-white selection:bg-gray-200 text-gray-900">
      {/* Navbar */}
      <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50 transition-all">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-black rounded-full flex items-center justify-center text-white shadow-md">
              <span className="font-serif italic font-bold text-lg">A</span>
            </div>
            <span className="text-2xl font-serif font-medium tracking-tight">Aevora</span>
          </div>
          <div className="hidden md:block text-xs font-medium text-gray-400 uppercase tracking-widest">
            Past & Present
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-8 fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-50 border border-gray-100 text-gray-600 text-xs font-semibold uppercase tracking-wider shadow-sm">
            <Sparkles size={12} className="text-yellow-500" />
            <span>Gemini Nano Banana Technology</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif text-gray-900 leading-[1.1] tracking-tight">
            Reunite with your <br/>
            <span className="italic text-gray-400">inner child.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 font-light leading-relaxed max-w-2xl mx-auto">
            Aevora weaves your photos together to create a hyper-realistic, aesthetic portrait of you embracing your younger self.
          </p>
        </div>

        {/* Upload Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 mb-16">
          <div className="space-y-4">
            <h3 className="text-center font-serif text-xl text-gray-800">The Past</h3>
            <ImageUploader
              label="Childhood Photo"
              subLabel="Upload a clear photo from your childhood"
              image={childPhoto}
              onImageUpload={setChildPhoto}
            />
          </div>
          <div className="space-y-4">
            <h3 className="text-center font-serif text-xl text-gray-800">The Present</h3>
            <ImageUploader
              label="Current Photo"
              subLabel="Upload a recent photo of yourself"
              image={adultPhoto}
              onImageUpload={setAdultPhoto}
            />
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-center mb-24 sticky bottom-8 z-40 pointer-events-none">
          <div className="pointer-events-auto bg-white p-2 rounded-full shadow-2xl shadow-black/10 border border-gray-100">
            <button
              onClick={handleGenerate}
              disabled={!isReady || generation.isLoading}
              className={`
                flex items-center gap-3 px-10 py-4 rounded-full font-medium text-lg transition-all duration-500
                ${isReady && !generation.isLoading
                  ? 'bg-black text-white hover:bg-gray-800 hover:scale-105 shadow-xl' 
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }
              `}
            >
              {generation.isLoading ? (
                <span className="animate-pulse">Creating Masterpiece...</span>
              ) : (
                <>
                  <Heart size={20} className={isReady ? "fill-white/20" : ""} />
                  <span>Generate Reunion</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Result Section */}
        <GeneratedResult 
          imageUrl={generation.resultImage}
          isLoading={generation.isLoading}
          error={generation.error}
        />

      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 mt-12 py-12 text-center">
        <p className="text-gray-400 text-sm font-light">Powered by Google Gemini 2.5 Flash Image</p>
      </footer>
    </div>
  );
};

export default App;