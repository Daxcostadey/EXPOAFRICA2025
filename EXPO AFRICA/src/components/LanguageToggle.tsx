import React from 'react';
import { Globe } from 'lucide-react';

interface LanguageToggleProps {
  language: 'fr' | 'ln';
  onToggle: (lang: 'fr' | 'ln') => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ language, onToggle }) => {
  return (
    <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full p-1 border border-amber-200">
      <button
        onClick={() => onToggle('fr')}
        className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium transition-all ${
          language === 'fr' 
            ? 'bg-gradient-to-r from-amber-500 to-emerald-500 text-white' 
            : 'text-gray-600 hover:text-gray-800'
        }`}
      >
        <Globe className="w-3 h-3" />
        <span>FR</span>
      </button>
      <button
        onClick={() => onToggle('ln')}
        className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium transition-all ${
          language === 'ln' 
            ? 'bg-gradient-to-r from-amber-500 to-emerald-500 text-white' 
            : 'text-gray-600 hover:text-gray-800'
        }`}
      >
        <Globe className="w-3 h-3" />
        <span>LN</span>
      </button>
    </div>
  );
};