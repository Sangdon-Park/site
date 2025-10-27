
import React, { useState } from 'react';
import JSZip from 'jszip';

interface LogoGridProps {
  logos: string[];
}

const LogoGrid: React.FC<LogoGridProps> = ({ logos }) => {
  const [isZipping, setIsZipping] = useState(false);

  if (logos.length === 0) {
    return null;
  }

  const handleDownload = (logoUrl: string, index: number) => {
    const link = document.createElement('a');
    link.href = logoUrl;
    link.download = `game-logo-${index + 1}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadAll = async () => {
    if (isZipping) return;
    setIsZipping(true);
    try {
      const zip = new JSZip();
      
      logos.forEach((logoUrl, index) => {
        const base64Data = logoUrl.split(',')[1];
        zip.file(`game-logo-${index + 1}.png`, base64Data, { base64: true });
      });

      const content = await zip.generateAsync({ type: 'blob' });
      
      const link = document.createElement('a');
      link.href = URL.createObjectURL(content);
      link.download = 'game-logos.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);

    } catch (error) {
      console.error("Failed to create zip file", error);
      alert("An error occurred while creating the zip file. Please try downloading individually.");
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div className="mt-12 w-full">
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <h2 className="text-3xl font-bold text-white">Your Logo Concepts</h2>
        <button
          onClick={handleDownloadAll}
          disabled={isZipping}
          className="font-semibold py-2 px-5 rounded-md transition-all duration-300 ease-in-out text-white
                     bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700
                     disabled:opacity-50 disabled:cursor-not-allowed disabled:from-gray-600 disabled:to-gray-700"
        >
          {isZipping ? 'Zipping...' : 'Download All'}
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {logos.map((logo, index) => (
          <div key={index} className="group relative aspect-square bg-gray-800 rounded-lg shadow-lg overflow-hidden border border-gray-700 transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-purple-500/30">
            <img src={logo} alt={`Generated Logo ${index + 1}`} className="w-full h-full object-contain" />
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={() => handleDownload(logo, index)}
                className="bg-purple-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-purple-700 transition-colors"
              >
                Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoGrid;