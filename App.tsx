
import React, { useState } from 'react';
import Header from './components/Header';
import LogoGeneratorForm from './components/LogoGeneratorForm';
import Spinner from './components/Spinner';
import LogoGrid from './components/LogoGrid';
import { generateLogos } from './services/geminiService';
import type { LogoRequest } from './types';

const App: React.FC = () => {
  const [logos, setLogos] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateLogos = async (data: LogoRequest) => {
    setIsLoading(true);
    setError(null);
    setLogos([]);

    try {
      const generatedImageUrls = await generateLogos(data);
      setLogos(generatedImageUrls);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 md:p-8">
      <div 
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10" 
        style={{backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=5')"}}
      ></div>
      <main className="container mx-auto max-w-7xl relative z-10 flex flex-col items-center">
        <Header />
        <LogoGeneratorForm onSubmit={handleGenerateLogos} isLoading={isLoading} />
        
        {isLoading && <Spinner />}

        {error && (
          <div className="mt-8 text-center bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-md max-w-2xl w-full">
            <p className="font-bold">Generation Failed</p>
            <p className="text-sm">{error}</p>
          </div>
        )}
        
        <LogoGrid logos={logos} />

      </main>
       <footer className="text-center py-8 mt-12 text-gray-500 relative z-10">
          <p>Powered by Google Gemini. Designed for creativity.</p>
      </footer>
    </div>
  );
};

export default App;
