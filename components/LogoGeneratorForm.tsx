import React, { useState } from 'react';
import type { LogoRequest } from '../types';

interface LogoGeneratorFormProps {
  onSubmit: (data: LogoRequest) => void;
  isLoading: boolean;
}

const LogoGeneratorForm: React.FC<LogoGeneratorFormProps> = ({ onSubmit, isLoading }) => {
  const [gameName, setGameName] = useState('');
  const [atmosphere, setAtmosphere] = useState('');
  const [genre, setGenre] = useState('');
  const [dimension, setDimension] = useState<'2D' | '3D'>('3D');
  const [stylization, setStylization] = useState<'Minimalist' | 'Stylized' | 'Ornate'>('Stylized');
  const [designElements, setDesignElements] = useState('');


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (gameName && atmosphere && genre) {
      onSubmit({ gameName, atmosphere, genre, dimension, stylization, designElements });
    }
  };

  const inputClasses = "w-full bg-gray-900 border border-gray-600 rounded-md py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500";
  const labelClasses = "block text-sm font-medium text-gray-300 mb-2";

  return (
    <div className="w-full max-w-2xl mx-auto bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-gray-700">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="gameName" className={labelClasses}>
            Game Name
          </label>
          <input
            type="text"
            id="gameName"
            value={gameName}
            onChange={(e) => setGameName(e.target.value)}
            placeholder="e.g., Cyberfall, Whispering Woods"
            className={inputClasses}
            required
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="atmosphere" className={labelClasses}>
                Game Atmosphere / Vibe
              </label>
              <input
                type="text"
                id="atmosphere"
                value={atmosphere}
                onChange={(e) => setAtmosphere(e.target.value)}
                placeholder="e.g., Dark cyberpunk, Cozy fantasy"
                className={inputClasses}
                required
              />
            </div>
            <div>
              <label htmlFor="genre" className={labelClasses}>
                Game Genre
              </label>
              <input
                type="text"
                id="genre"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                placeholder="e.g., RPG, Puzzle, Survival"
                className={inputClasses}
                required
              />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label className={labelClasses}>Game Dimension</label>
                <div className="flex items-center space-x-4 bg-gray-900 border border-gray-600 rounded-md p-1">
                    <button type="button" onClick={() => setDimension('2D')} className={`w-full py-2 rounded-md transition-colors text-sm font-semibold ${dimension === '2D' ? 'bg-purple-600 text-white' : 'bg-transparent text-gray-400 hover:bg-gray-700'}`}>2D</button>
                    <button type="button" onClick={() => setDimension('3D')} className={`w-full py-2 rounded-md transition-colors text-sm font-semibold ${dimension === '3D' ? 'bg-purple-600 text-white' : 'bg-transparent text-gray-400 hover:bg-gray-700'}`}>3D</button>
                </div>
            </div>
            <div>
                <label htmlFor="stylization" className={labelClasses}>Stylization Level</label>
                 <select 
                    id="stylization" 
                    value={stylization}
                    onChange={(e) => setStylization(e.target.value as any)}
                    className={inputClasses}
                 >
                    <option>Minimalist</option>
                    <option>Stylized</option>
                    <option>Ornate</option>
                 </select>
            </div>
        </div>

        <div>
          <label htmlFor="designElements" className={labelClasses}>
            Key Design Elements / Keywords (Optional)
          </label>
          <input
            type="text"
            id="designElements"
            value={designElements}
            onChange={(e) => setDesignElements(e.target.value)}
            placeholder="e.g., Neon, Gothic, Clean, Mechanical, Flowing"
            className={inputClasses}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !gameName || !atmosphere || !genre}
          className="w-full font-bold text-lg py-3 px-4 rounded-md transition-all duration-300 ease-in-out text-white
                     bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700
                     disabled:opacity-50 disabled:cursor-not-allowed disabled:from-gray-600 disabled:to-gray-700 flex items-center justify-center"
        >
          {isLoading ? 'Generating...' : 'Generate 10 Logos'}
        </button>
      </form>
    </div>
  );
};

export default LogoGeneratorForm;